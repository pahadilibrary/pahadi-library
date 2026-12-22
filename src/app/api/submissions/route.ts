import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase';
import { allow, clientIp } from '@/lib/rate-limit';
import { email as checkEmail, escapeHtml, httpUrl, text } from '@/lib/validate';

const HOUR = 60 * 60 * 1000;

// POST — public form submission (from /contribute page)
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Hidden "website" field: people never see it, spam bots fill it in. Pretend it worked.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ success: true });
  }

  const row = {
    contributor_name: text(body.contributor_name, 120),
    contributor_village: text(body.contributor_village, 160),
    song_name: text(body.song_name, 200),
    occasion: text(body.occasion, 80),
    lyrics: text(body.lyrics, 40000),
    cultural_context: text(body.cultural_context, 8000),
    youtube_link: httpUrl(body.youtube_link),
    email: checkEmail(body.email),
  };

  if (!row.contributor_name || !row.song_name) {
    return NextResponse.json({ error: 'Name and song name are required' }, { status: 400 });
  }
  if (row.email === null) {
    return NextResponse.json({ error: 'Please check the email address' }, { status: 400 });
  }
  if (row.youtube_link === null) {
    return NextResponse.json({ error: 'Please check the YouTube link' }, { status: 400 });
  }
  const tooLong = Object.entries(row).find(([, v]) => v === null);
  if (tooLong) {
    return NextResponse.json({ error: 'One of the fields is too long' }, { status: 400 });
  }

  const ip = clientIp(request);
  if (!allow(`submit:${ip}`, 5, HOUR) || !allow('submit:all', 60, HOUR)) {
    return NextResponse.json(
      { error: 'Too many submissions for now. Please try again in an hour.' },
      { status: 429, headers: { 'Retry-After': '3600' } },
    );
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from('submissions').insert(row);

  if (error) {
    console.error('Submission insert failed:', error.message);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }

  // Email notification to admin. Everything from the form is escaped.
  try {
    const resendKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL;
    if (resendKey && adminEmail) {
      const e = (v: string | null) => escapeHtml(v || '');
      const subjectSong = (row.song_name || '').replace(/[\r\n]+/g, ' ').slice(0, 120);
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Himalaya Folk <onboarding@resend.dev>',
          to: adminEmail,
          subject: `New Song Submission: ${subjectSong}`,
          html: `
            <h2>New Song Submission</h2>
            <p><strong>Song:</strong> ${e(row.song_name)}</p>
            <p><strong>By:</strong> ${e(row.contributor_name)} from ${e(row.contributor_village) || 'N/A'}</p>
            <p><strong>Occasion:</strong> ${e(row.occasion) || 'N/A'}</p>
            <p><strong>Email:</strong> ${e(row.email) || 'Not provided'}</p>
            <br/>
            <p>Review this submission in your <a href="https://himalayafolk.com/admin/submissions">admin dashboard</a>.</p>
          `,
        }),
        signal: AbortSignal.timeout(8000),
      });
    }
  } catch {
    // Email is optional — don't fail the submission
  }

  return NextResponse.json({ success: true });
}
