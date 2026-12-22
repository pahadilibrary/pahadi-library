import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, SESSION_MAX_AGE, checkAdminPassword, createSessionToken } from '@/lib/admin-auth';
import { clientIp, isLimited, recordHit } from '@/lib/rate-limit';

// Password sign-in for /admin. The password is set via the ADMIN_PASSWORD env var.

const FAIL_WINDOW = 15 * 60 * 1000; // 15 minutes
const FAILS_PER_IP = 5;
const FAILS_TOTAL = 30; // across all visitors, per server instance

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function POST(request: NextRequest) {
  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Admin not configured' }, { status: 500 });
  }

  const ipKey = `login:${clientIp(request)}`;
  if (isLimited(ipKey, FAILS_PER_IP, FAIL_WINDOW) || isLimited('login:all', FAILS_TOTAL, FAIL_WINDOW)) {
    return NextResponse.json(
      { error: 'Too many attempts. Try again in 15 minutes.' },
      { status: 429, headers: { 'Retry-After': '900' } },
    );
  }

  let password: unknown;
  try {
    ({ password } = await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  if (!checkAdminPassword(password)) {
    recordHit(ipKey, FAIL_WINDOW);
    recordHit('login:all', FAIL_WINDOW);
    await wait(800); // slows guessing
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  const token = createSessionToken();
  if (!token) return NextResponse.json({ error: 'Admin not configured' }, { status: 500 });

  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: SESSION_MAX_AGE,
    path: '/',
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(ADMIN_COOKIE);
  return response;
}
