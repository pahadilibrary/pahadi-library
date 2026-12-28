import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { getArchiveSongs, getFolkSongs, getSongBySlug } from '@/lib/songs-db';
import { isFolkSong } from '@/lib/folk';
import { storyFor } from '@/lib/folk-stories';
import { languageOf } from '@/lib/regions';
import SongPage, { FOLK_SECTION, songMetadata } from '@/components/SongPage';
import FolkStoryPage from '@/components/folk/FolkStoryPage';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isFolkSong(slug)) return {};
  const song = await getSongBySlug(slug);
  if (!song) return {};
  const base = songMetadata(song);
  const story = storyFor(slug);
  if (!story) return base;

  const lang = languageOf(song);
  const title = `${song.title.trim()}: ${lang} folk song with lyrics, translation & story`;
  const description = `${story.dek} ${song.artist?.trim() ? `Sung by ${song.artist.trim()}. ` : ''}${story.from.did} by Team ${story.from.team.name}.`;
  return {
    ...base,
    title,
    description,
    openGraph: { ...base.openGraph, title, description },
    twitter: { ...base.twitter, title, description },
  };
}

export default async function FolkSongDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  // Not a folk song (or an old link from before Folk Songs reopened): the Folk Songs page
  if (!isFolkSong(slug)) redirect('/folk-songs');

  const { listen } = await searchParams;
  const song = await getSongBySlug(slug);
  if (!song) notFound();

  // More folk songs if there are others yet; otherwise the latest songs
  const folk = await getFolkSongs();
  const otherFolk = folk.filter((s) => s.slug !== slug).slice(0, 3);
  const related = otherFolk.length ? otherFolk : (await getArchiveSongs()).slice(0, 3);
  const relatedHeading = otherFolk.length ? 'More folk songs' : 'More songs';
  const relatedLink = otherFolk.length ? { href: '/folk-songs', label: 'All folk songs →' } : { href: '/songs', label: 'All songs →' };

  const story = storyFor(slug);
  if (!story) {
    return (
      <SongPage
        song={song}
        section={FOLK_SECTION}
        related={related}
        relatedHeading={relatedHeading}
        relatedLink={relatedLink}
        autoStart={listen === '1'}
      />
    );
  }

  // The next one in the book: the folk song numbered after this one
  const next = folk.find((s) => storyFor(s.slug)?.number === story.number + 1) ?? null;

  return (
    <FolkStoryPage
      song={song}
      story={story}
      related={related}
      relatedHeading={relatedHeading}
      relatedLink={relatedLink}
      nextSong={next}
      autoStart={listen === '1'}
    />
  );
}
