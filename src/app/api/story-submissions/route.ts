import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase';
import { allow, clientIp } from '@/lib/rate-limit';
import { email as checkEmail, escapeHtml, text } from '@/lib/validate';

const HOUR = 60 * 60 * 1000;

/** An Instagram handle without the @, '' when empty, null when it can't be one */
function instagramHandle(value: unknown): string | null {
  const v = text(value, 100);
  if (v === null) return null;
  if (v === '') return '';
  const handle = v
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .replace(/[/?#].*$/, '')
    .replace(/^@/, '');
  return /^[A-Za-z0-9._]{1,30}$/.test(handle) ? handle : null;
}

/** true / false when answered, null when left alone */
function yesNo(value: unknown): boolean | null {
  return value === true || value === false ? value : null;
}

// POST — a story or lore, from the /contribute/story page. Nothing in it is required,
// except that there is some story to read.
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
    story_text: text(body.story_text, 40000),
    story_native: text(body.story_native, 40000),
    native_language: text(body.native_language, 80),
    contributor_name: text(body.contributor_name, 120),
    region: text(body.region, 200),
    instagram: instagramHandle(body.instagram),
    email: checkEmail(body.email),
    tag_on_instagram: yesNo(body.tag_on_instagram),
    credit_on_site: yesNo(body.credit_on_site),
  };

  if (row.instagram === null) {
    return NextResponse.json({ error: 'Please check the Instagram username' }, { status: 400 });
  }
  if (row.email === null) {
    return NextResponse.json({ error: 'Please check the email address' }, { status: 400 });
  }
  const { tag_on_instagram, credit_on_site, ...texts } = row;
  if (Object.values(texts).some((v) => v === null)) {
    return NextResponse.json({ error: 'One of the fields is too long' }, { status: 400 });
  }
  if (!row.story_text && !row.story_native) {
    return NextResponse.json({ error: 'Write the story in at least one of the two boxes' }, { status: 400 });
  }

  const ip = clientIp(request);
  if (!allow(`story:${ip}`, 5, HOUR) || !allow('story:all', 60, HOUR)) {
    return NextResponse.json(
      { error: 'Too many stories for now. Please try again in an hour.' },
      { status: 429, headers: { 'Retry-After': '3600' } },
    );
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from('story_submissions').insert({ ...texts, tag_on_instagram, credit_on_site });

  if (error) {
    console.error('Story submission insert failed:', error.message);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }

  // Email the story to the admin. Everything from the form is escaped.
  try {
    const resendKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL;
    if (resendKey && adminEmail) {
      const e = (v: string | null | undefined) => escapeHtml(v || '');
      const answer = (v: boolean | null) => (v === null ? 'Not answered' : v ? 'Yes' : 'No');
      const who = (row.contributor_name || 'Someone').replace(/[\r\n]+/g, ' ').slice(0, 80);
      const block = (label: string, v: string | null) =>
        v ? `<h3>${label}</h3><p style="white-space:pre-wrap">${e(v)}</p>` : '';
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: 'Himalaya Folk <onboarding@resend.dev>',
          to: adminEmail,
          subject: `New story shared by ${who}`,
          html: `
            <h2>A new story for Himalaya Folk</h2>
            <p><strong>By:</strong> ${e(row.contributor_name) || 'Not given'}${row.region ? ` (${e(row.region)})` : ''}</p>
            <p><strong>Instagram:</strong> ${row.instagram ? '@' + e(row.instagram) : 'Not given'} · <strong>Email:</strong> ${e(row.email) || 'Not given'}</p>
            <p><strong>Tag them on Instagram:</strong> ${answer(tag_on_instagram)} · <strong>Name and region on the site:</strong> ${answer(credit_on_site)}</p>
            ${block('In Hindi or English', row.story_text)}
            ${block(`In their own language${row.native_language ? ` (${e(row.native_language)})` : ''}`, row.story_native)}
            <p>See all stories in your <a href="https://himalayafolk.com/admin/stories">admin dashboard</a>.</p>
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
