import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { getArchiveSongs, getSongBySlug } from '@/lib/songs-db';
import { isFolkSong } from '@/lib/folk';
import SongPage, { SONGS_SECTION, songMetadata } from '@/components/SongPage';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const song = await getSongBySlug(slug);
  return song ? songMetadata(song) : {};
}

export default async function SongDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  // Folk songs have their pages under /folk-songs
  if (isFolkSong(slug)) permanentRedirect(`/folk-songs/${slug}`);

  const { listen } = await searchParams;
  const song = await getSongBySlug(slug);
  if (!song) notFound();

  // More songs: the latest additions (the list comes newest first)
  const related = (await getArchiveSongs()).filter((s) => s.slug !== slug).slice(0, 3);

  return <SongPage song={song} section={SONGS_SECTION} related={related} autoStart={listen === '1'} />;
}
