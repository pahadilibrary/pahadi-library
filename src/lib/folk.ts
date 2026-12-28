/**
 * Folk Songs: the older songs, sung in the villages and passed on by singing
 * them. They live in the same `songs` table as the rest of the archive (same
 * lyrics reader, covers and listen button); this list is what files a song
 * under Folk Songs instead of Songs.
 */
export const FOLK_SONG_SLUGS = new Set<string>(['tenfa']);

export function isFolkSong(slug: string): boolean {
  return FOLK_SONG_SLUGS.has(slug);
}

/** Where a song's page lives. */
export function songHref(slug: string): string {
  return isFolkSong(slug) ? `/folk-songs/${slug}` : `/songs/${slug}`;
}
