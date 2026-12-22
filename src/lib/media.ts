/**
 * A song's listen link lives in `audio_url`. It can be a YouTube link
 * (youtu.be/…, youtube.com/watch?v=…, /shorts/…, /embed/…) or a direct
 * audio file URL.
 */

const ID = /^[A-Za-z0-9_-]{11}$/;

/** The YouTube video id in a link, or null if it isn't a YouTube link. */
export function youtubeId(url?: string | null): string | null {
  if (!url || !url.trim()) return null;
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^(www|m)\./, '');
    let id: string | null = null;
    if (host === 'youtu.be') {
      id = u.pathname.slice(1).split('/')[0];
    } else if (host === 'youtube.com' || host === 'music.youtube.com' || host === 'youtube-nocookie.com') {
      id = u.searchParams.get('v') ?? u.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/)?.[1] ?? null;
    }
    return id && ID.test(id) ? id : null;
  } catch {
    return null;
  }
}

/** True when a song has something to play. */
export function hasListen(url?: string | null): boolean {
  return Boolean(url && /^https?:\/\//i.test(url.trim()));
}
