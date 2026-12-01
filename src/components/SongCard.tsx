import Link from 'next/link';
import { languageOf } from '@/lib/regions';
import SongCover from './SongCover';

export interface SongCardData {
  slug: string;
  title: string;
  artist?: string | null;
  image?: string | null;
  region?: string | null;
  district?: string | null;
  language?: string | null;
}

/** A song as an archive print: its illustrated cover in a wool mat, with a catalogue label underneath. */
export default function SongCard({ song, index }: { song: SongCardData; index?: number }) {
  const lang = languageOf(song);
  const number = typeof index === 'number' ? `No. ${String(index + 1).padStart(2, '0')} · ` : '';

  return (
    <Link href={`/songs/${song.slug}`} className="hf-card">
      <div className="hf-card-mat">
        <SongCover slug={song.slug} title={song.title} className="hf-card-art" />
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
