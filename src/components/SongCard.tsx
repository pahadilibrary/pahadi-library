import Link from 'next/link';
import { languageOf } from '@/lib/regions';
import { hasListen } from '@/lib/media';
import SongCover from './SongCover';
import PlaySeal from './PlaySeal';
import { coverAccent } from './covers';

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
 * catalogue label underneath. Songs with a listen link get a play button on
 * the cover (a seal in the cover's own colour), which opens the song with the
 * player already going.
 */
export default function SongCard({ song, index }: { song: SongCardData; index?: number }) {
  const lang = languageOf(song);
  const number = typeof index === 'number' ? `No. ${String(index + 1).padStart(2, '0')} · ` : '';
  const href = `/songs/${song.slug}`;
  const title = song.title.trim();
  const listen = hasListen(song.audio_url ?? song.audioUrl);
  const seal = coverAccent(song.slug);

  return (
    <div className="hf-card">
      <div className="hf-card-matwrap">
        <Link href={href} className="hf-card-mat" tabIndex={-1} aria-hidden="true">
          <SongCover slug={song.slug} title={song.title} className="hf-card-art" />
        </Link>
        {listen ? (
          <Link href={`${href}?listen=1`} className="hf-seal hf-card-play" aria-label={`Listen to ${title}`} title="Listen">
            <PlaySeal color={seal.color} ink={seal.ink} />
          </Link>
        ) : null}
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
