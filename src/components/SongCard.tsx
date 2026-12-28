import Link from 'next/link';
import { languageOf } from '@/lib/regions';
import { songHref } from '@/lib/folk';
import SongCover from './SongCover';

export interface SongCardData {
  slug: string;
  title: string;
  artist?: string | null;
  image?: string | null;
  region?: string | null;
  district?: string | null;
  language?: string | null;
  audio_url?: string | null;
  audioUrl?: string | null;
}

/**
 * A song as an archive print: its illustrated cover in a wool mat, with a
 * catalogue label underneath. The play seal lives only on the song's own
 * page, not on these cards.
 */
export default function SongCard({ song, index }: { song: SongCardData; index?: number }) {
  const lang = languageOf(song);
  const number = typeof index === 'number' ? `No. ${String(index + 1).padStart(2, '0')} · ` : '';
  const href = songHref(song.slug);
  const title = song.title.trim();

  return (
    <div className="hf-card">
      <div className="hf-card-matwrap">
        <Link href={href} className="hf-card-mat" tabIndex={-1} aria-hidden="true">
          <SongCover slug={song.slug} title={song.title} className="hf-card-art" />
        </Link>
      </div>
      <Link href={href} className="hf-card-body">
        <span className="hf-card-no">{number}{lang}</span>
        <h3 className="hf-card-title">{title}</h3>
        {song.artist?.trim() ? <p className="hf-card-artist">{song.artist.trim()}</p> : null}
        <span className="hf-card-more">Lyrics &amp; translation →</span>
      </Link>
    </div>
  );
}
