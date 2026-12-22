// Input checks shared by the public forms.

/** Trimmed string, or '' when missing. null when it is not a string or is too long. */
export function text(value: unknown, max: number): string | null {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') return null;
  const v = value.trim();
  return v.length > max ? null : v;
}

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;

/** Lower-cased email, '' when empty, null when invalid. */
export function email(value: unknown): string | null {
  const v = text(value, 254);
  if (v === null) return null;
  if (v === '') return '';
  return EMAIL_RE.test(v) ? v.toLowerCase() : null;
}

/** An http(s) link, '' when empty, null when invalid. */
export function httpUrl(value: unknown, max = 500): string | null {
  const v = text(value, max);
  if (v === null) return null;
  if (v === '') return '';
  try {
    const u = new URL(v);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null;
  } catch {
    return null;
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** JSON for a <script type="application/ld+json"> tag that cannot close the tag early. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
