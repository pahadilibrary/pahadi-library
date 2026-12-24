'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { youtubeId } from '@/lib/media';
import PlaySeal from './PlaySeal';

/**
 * Listening on a song page. <ListenProvider> holds one player for the page;
 * inside it, <ListenButton> (beside the title) and <ListenCover> (the cover,
 * with its seal) both start and pause it. The player docks at the bottom of
 * the screen so the song keeps playing while the reader scrolls the lyrics.
 *
 * YouTube links play in YouTube's own embedded player (kept visible, as
 * YouTube requires); any other link plays as an audio file.
 * `autoStart` (arriving via a song card's seal, ?listen=1) opens it at once.
 */

interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  destroy(): void;
}

interface YTNamespace {
  Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytReady: Promise<YTNamespace> | null = null;

function loadYouTube(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!ytReady) {
    ytReady = new Promise((resolve) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        if (window.YT) resolve(window.YT);
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    });
  }
  return ytReady;
}

interface ListenState {
  title: string;
  open: boolean;
  playing: boolean;
  toggle: () => void;
}

const ListenContext = createContext<ListenState | null>(null);

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 2.5v11l9.5-5.5z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />
    </svg>
  );
}

export function ListenProvider({
  url,
  title,
  artist,
  autoStart = false,
  children,
}: {
  url: string;
  title: string;
  artist?: string | null;
  autoStart?: boolean;
  children: ReactNode;
}) {
  const videoId = youtubeId(url);
  const [open, setOpen] = useState(autoStart);
  const [playing, setPlaying] = useState(false);
  const videoBox = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const audio = useRef<HTMLAudioElement>(null);

  /* load YouTube's player script early, so pressing play starts quickly */
  useEffect(() => {
    if (videoId) loadYouTube().catch(() => {});
  }, [videoId]);

  /* came from a song card's seal: tidy ?listen=1 out of the address */
  useEffect(() => {
    if (!autoStart) return;
    const params = new URLSearchParams(window.location.search);
    if (!params.has('listen')) return;
    params.delete('listen');
    const rest = params.toString();
    window.history.replaceState(window.history.state, '', window.location.pathname + (rest ? `?${rest}` : '') + window.location.hash);
  }, [autoStart]);

  /* build the YouTube player inside the dock when it opens */
  useEffect(() => {
    if (!open || !videoId) return;
    let cancelled = false;
    const box = videoBox.current;
    loadYouTube().then((YT) => {
      if (cancelled || !box) return;
      const target = document.createElement('div');
      box.appendChild(target);
      player.current = new YT.Player(target, {
        host: 'https://www.youtube-nocookie.com',
        videoId,
        playerVars: { autoplay: 1, playsinline: 1, rel: 0 },
        events: {
          onReady: (e: { target: YTPlayer }) => e.target.playVideo(),
          onStateChange: (e: { data: number }) => setPlaying(e.data === 1 || e.data === 3),
        },
      });
    });
    return () => {
      cancelled = true;
      player.current?.destroy();
      player.current = null;
      if (box) box.innerHTML = '';
    };
  }, [open, videoId]);

  /* a review video on the page started: pause the song */
  useEffect(() => {
    const pause = () => {
      try {
        if (typeof player.current?.pauseVideo === 'function') player.current.pauseVideo();
      } catch { /* player not ready yet */ }
      audio.current?.pause();
    };
    window.addEventListener('hf:pause-song', pause);
    return () => window.removeEventListener('hf:pause-song', pause);
  }, []);

  /* the song started: let a review video on the page stop */
  useEffect(() => {
    if (playing) window.dispatchEvent(new Event('hf:song-play'));
  }, [playing]);

  /* room at the bottom of the page for the dock */
  useEffect(() => {
    document.body.classList.toggle('hf-has-player', open);
    return () => document.body.classList.remove('hf-has-player');
  }, [open]);

  function toggle() {
    if (!open) {
      setOpen(true);
      return;
    }
    if (videoId) {
      if (playing) player.current?.pauseVideo();
      else player.current?.playVideo();
    } else if (audio.current) {
      if (audio.current.paused) audio.current.play().catch(() => {});
      else audio.current.pause();
    }
  }

  function close() {
    setOpen(false);
    setPlaying(false);
  }

  return (
    <ListenContext.Provider value={{ title, open, playing, toggle }}>
      {children}
      {open ? (
        <div className="hf-player" role="region" aria-label={`Now playing: ${title}`}>
          <div className="hf-player-bar">
            <div className="hf-player-text">
              <span className="hf-player-label">Now playing</span>
              <strong>{title}</strong>
              {artist?.trim() ? <span className="hf-player-artist">{artist.trim()}</span> : null}
            </div>
            <button type="button" className="hf-player-close" onClick={close} aria-label="Close the player">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          </div>
          {videoId ? (
            <div className="hf-player-video" ref={videoBox} />
          ) : (
            <audio
              ref={audio}
              className="hf-player-audio"
              src={url}
              controls
              autoPlay
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
            >
              Your browser can&apos;t play this recording.
            </audio>
          )}
        </div>
      ) : null}
    </ListenContext.Provider>
  );
}

/** The Listen / Pause button beside the title. */
export function ListenButton() {
  const ctx = useContext(ListenContext);
  if (!ctx) return null;
  const { title, open, playing, toggle } = ctx;
  return (
    <div className="hf-listen">
      <button
        type="button"
        className={`hf-listen-btn${playing ? ' is-playing' : ''}`}
        onClick={toggle}
        aria-label={playing ? `Pause ${title}` : `Listen to ${title}`}
      >
        <span className="hf-listen-icon">{playing ? <PauseIcon /> : <PlayIcon />}</span>
        <span>{playing ? 'Pause' : open ? 'Play' : 'Listen'}</span>
      </button>
      <span className="hf-listen-note">plays on while you read</span>
    </div>
  );
}

/** The song page's cover: tap anywhere on it to play or pause; its seal shows which. */
export function ListenCover({ color, ink, children }: { color: string; ink: string; children: ReactNode }) {
  const ctx = useContext(ListenContext);
  if (!ctx) return <>{children}</>;
  const { title, playing, toggle } = ctx;
  return (
    <div className="hf-song-cover-listen">
      {children}
      <button
        type="button"
        className="hf-cover-hit"
        onClick={toggle}
        aria-label={playing ? `Pause ${title}` : `Listen to ${title}`}
      />
      <span className={`hf-seal${playing ? ' is-playing' : ''}`} style={{ ['--seal' as string]: color }} aria-hidden="true">
        <PlaySeal color={color} ink={ink} playing={playing} />
      </span>
    </div>
  );
}
