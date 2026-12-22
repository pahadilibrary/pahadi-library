// Small in-memory rate limiter for the public forms and the admin login.
// It lives in one server instance's memory, so it is a speed bump rather than a wall,
// but it stops one machine from hammering a form or guessing passwords quickly.

const buckets = new Map<string, number[]>();

function recent(key: string, windowMs: number, now: number): number[] {
  return (buckets.get(key) ?? []).filter(t => now - t < windowMs);
}

function sweep(now: number) {
  if (buckets.size < 5000) return;
  for (const [key, times] of buckets) {
    if (!times.length || now - times[times.length - 1] > 24 * 60 * 60 * 1000) buckets.delete(key);
  }
}

/** True if `key` already has `limit` hits inside the window. Does not count a hit. */
export function isLimited(key: string, limit: number, windowMs: number): boolean {
  return recent(key, windowMs, Date.now()).length >= limit;
}

/** Counts a hit for `key`. */
export function recordHit(key: string, windowMs: number) {
  const now = Date.now();
  const times = recent(key, windowMs, now);
  times.push(now);
  buckets.set(key, times);
  sweep(now);
}

/** Counts a hit and says whether it was allowed (at most `limit` per window). */
export function allow(key: string, limit: number, windowMs: number): boolean {
  if (isLimited(key, limit, windowMs)) return false;
  recordHit(key, windowMs);
  return true;
}

/** The visitor's IP. On Vercel these headers are set by the platform, not the visitor. */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}
