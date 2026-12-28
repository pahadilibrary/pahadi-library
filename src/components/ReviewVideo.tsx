'use client';

import { useEffect, useState } from 'react';

/**
 * A review video, embedded. Until it is played it is only a poster (no
 * YouTube player loads, nothing is sent to YouTube but the thumbnail fetch).
 * Playing it pauses the song's own player; starting the song again puts the
 * review back to its poster, so the two never play over each other.
 */
export default function ReviewVideo({ videoId, title, kind = 'review' }: { videoId: string; title: string; kind?: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const off = () => setOn(false);
    window.addEventListener('hf:song-play', off);
    return () => window.removeEventListener('hf:song-play', off);
  }, []);

  function start() {
    window.dispatchEvent(new Event('hf:pause-song'));
    setOn(true);
  }

  return (
    <div className="hf-review-video">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button type="button" className="hf-review-poster" onClick={start} aria-label={`Play the ${kind}: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a YouTube thumbnail, shown as is */}
          <img src={`https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="hf-review-play" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M4.5 2.5v11l9.5-5.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
