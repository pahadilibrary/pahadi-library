import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase';
import { allow, clientIp } from '@/lib/rate-limit';
import { email as checkEmail } from '@/lib/validate';

const HOUR = 60 * 60 * 1000;

// POST — public newsletter signup (from footer)
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const email = checkEmail(body.email);
  if (!email) {
    return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
  }

  if (!allow(`news:${clientIp(request)}`, 5, HOUR) || !allow('news:all', 100, HOUR)) {
    return NextResponse.json(
      { error: 'Too many sign-ups for now. Please try again later.' },
      { status: 429, headers: { 'Retry-After': '3600' } },
    );
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from('newsletter_subscribers')
    .upsert({ email, active: true }, { onConflict: 'email' });

  if (error) {
    console.error('Newsletter signup failed:', error.message);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
