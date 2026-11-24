import Link from 'next/link';
import { languageOf } from '@/lib/regions';

export interface SongCardData {
  slug: string;
  title: string;
  artist?: string | null;
  image?: string | null;
  region?: string | null;
  district?: string | null;
  language?: string | null;
}

/**
 * A song as an archive print: the cover (album art, video still, anything)
 * sits in a wool mat, with a catalogue label underneath.
 */
export default function SongCard({ song, index }: { song: SongCardData; index?: number }) {
  const lang = languageOf(song);
  const number = typeof index === 'number' ? `No. ${String(index + 1).padStart(2, '0')} · ` : '';

  return (
    <Link href={`/songs/${song.slug}`} className="hf-card">
      <div className="hf-card-mat">
        {song.image ? (
          <img src={song.image} alt={`Cover for ${song.title}`} loading="lazy" />
        ) : (
          <div className="hf-card-blank" aria-hidden="true">
            <svg viewBox="0 0 120 60" preserveAspectRatio="none">
              <path d="M0 50 L22 30 L36 40 L58 14 L78 36 L94 24 L120 44 L120 60 L0 60 Z" />
            </svg>
          </div>
        )}
      </div>
      <div className="hf-card-body">
        <span className="hf-card-no">{number}{lang}</span>
        <h3 className="hf-card-title">{song.title.trim()}</h3>
        {song.artist?.trim() ? <p className="hf-card-artist">{song.artist.trim()}</p> : null}
        <span className="hf-card-more">Lyrics &amp; translation →</span>
      </div>
    </Link>
  );
}
