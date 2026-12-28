import { createAdminClient } from './supabase';
import { isFolkSong } from './folk';
import type { Song } from './types';

/**
 * Which songs are visible: the published ones. Locally, drafts named in
 * PREVIEW_DRAFT_SLUGS (comma-separated, set only in .env.development.local)
 * show too, so a new song can be checked before it goes live.
 */
function visible(): string {
  const preview = (process.env.PREVIEW_DRAFT_SLUGS || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => /^[A-Za-z0-9-]+$/.test(s));
  return preview.length ? `status.eq.published,slug.in.(${preview.join(',')})` : 'status.eq.published';
}

export async function getAllSongsFromDB(): Promise<Song[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .or(visible())
    .order('created_at', { ascending: false }) // newest first
    .order('title', { ascending: true });

  if (error) {
    console.error('Error fetching songs:', error);
    return [];
  }
  return data || [];
}

/** The Songs archive: every song except those filed under Folk Songs. */
export async function getArchiveSongs(): Promise<Song[]> {
  return (await getAllSongsFromDB()).filter((s) => !isFolkSong(s.slug));
}

/** The songs filed under Folk Songs, newest first. */
export async function getFolkSongs(): Promise<Song[]> {
  return (await getAllSongsFromDB()).filter((s) => isFolkSong(s.slug));
}

export async function getSongBySlug(slug: string): Promise<Song | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .eq('slug', slug)
    .or(visible())
    .single();

  if (error) return null;
  return data;
}

export async function getFeaturedSongs(): Promise<Song[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .eq('status', 'published')
    .eq('featured', true)
    .order('created_at', { ascending: false }) // newest first
    .order('title', { ascending: true });

  if (error) return [];
  return data || [];
}

export async function getRegionsFromDB(): Promise<string[]> {
  const songs = await getAllSongsFromDB();
  return [...new Set(songs.map(s => s.region).filter(Boolean))];
}

export async function getOccasionsFromDB(): Promise<string[]> {
  const songs = await getAllSongsFromDB();
  return [...new Set(songs.map(s => s.occasion).filter(Boolean))];
}
