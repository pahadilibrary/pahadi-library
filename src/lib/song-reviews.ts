/**
 * Video reviews of particular songs by other people, kept in code by song
 * slug like the covers. A song listed here gets an "A closer look" section
 * at the end of its page: a line pointing to the reviewer's channel and the
 * review itself, embedded.
 */

export interface SongReview {
  /** who made the review */
  by: string;
  /** their channel's name and address */
  channel: string;
  channelUrl: string;
  /** the review video on YouTube */
  videoId: string;
  videoTitle: string;
}

export const SONG_REVIEWS: Record<string, SongReview> = {
  jhauliye: {
    by: 'Hanish',
    channel: 'So Explained',
    channelUrl: 'https://www.youtube.com/@soexplained',
    videoId: 'dcrBkuuRjUw',
    videoTitle: 'Jhauliye, Pahadi to Hindi: full explanation by So Explained',
  },
  'jumi-jumi-rohru-ri-jaatre': {
    by: 'Hanish',
    channel: 'So Explained',
    channelUrl: 'https://www.youtube.com/@soexplained',
    videoId: 'nGCqw50QZnI',
    videoTitle: 'Jumi jumi o Rohru jatre, Pahadi to Hindi: full explanation by So Explained',
  },
};

export function reviewFor(slug: string): SongReview | null {
  return SONG_REVIEWS[slug] ?? null;
}
