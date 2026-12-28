/**
 * Folk Songs are laid out as a storybook: an opening page, chapters with the
 * story the song carries, the song itself verse by verse with notes in the
 * margin, plates of anything the song names, and a colophon of who made it.
 *
 * The song's own text (the lyrics and their translations) lives in the
 * database; what's here is the book around it. Everything in a story should
 * come from the people credited for it.
 */
import { ZEDTELLS, type Team } from '@/lib/song-credits';

export interface StoryImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Where a picture came from, and the terms it's shared under. */
export interface ImageCredit {
  /** e.g. "Photographed near Khaliya, Uttarakhand, by Dee Shea Himes" */
  text: string;
  source: { name: string; url: string };
  license: { name: string; url?: string };
  /** Changes made for this page, if any (CC BY asks for these to be noted) */
  changes?: string;
}

/** A plate of something the song names: a flower, a tool, a place. */
export interface StoryPlate {
  id: string;
  name: string;
  /** Its scientific name, set in italics */
  scientific?: string;
  /** How the song itself names it, if different */
  inSong?: string;
  note: string;
  image: StoryImage;
  /** A small square close-up for the margin of the verse it's sung in */
  thumb: StoryImage;
  credit: ImageCredit;
}

/** A note in the margin beside one verse (counted from 1). */
export interface VerseNote {
  verse: number;
  term: string;
  /** Set in italics after the term */
  scientific?: string;
  text: string;
  /** Show this plate's close-up with the note */
  plate?: string;
}

export interface StoryChapter {
  id: string;
  title: string;
  /** What the chapter shows besides its text */
  kind: 'text' | 'song' | 'plates';
  paragraphs: string[];
  /** A drawing set into the chapter */
  figure?: 'seasons';
  /** A line from the song, set large after the chapter's text */
  quote?: { text: string; cite: string };
}

export interface CreditLine {
  label: string;
  /** Plain text, or the team (linked) */
  value: string | { team: Team; person?: string };
}

export interface FolkStory {
  slug: string;
  /** The song's number in the Folk Songs book: No. 01, No. 02… */
  number: number;
  /** The opening page's standfirst */
  dek: string;
  /** Who the book of this song comes from */
  from: {
    team: Team;
    /** What they did, for the byline: "<did> by Team <name>" */
    did: string;
    /** The thank-you note on the opening page */
    note: string;
  };
  chapters: StoryChapter[];
  verseNotes: VerseNote[];
  plates: StoryPlate[];
  /** The recording, embedded near the end */
  recording?: { by: Team; caption: string };
  colophon: CreditLine[];
}

const TENFA: FolkStory = {
  slug: 'tenfa',
  number: 1,
  dek: 'High on the summer pastures, a shepherd asks a friend going home to carry a gift to the woman he loves. Food cannot be sent, so he sends flowers.',
  from: {
    team: ZEDTELLS,
    did: 'Recorded, translated and researched',
    note: 'This whole story is the work of Team Zedtells. They recorded Inder Devi singing Tenfa, Pramiti Negi translated it into English, and the story behind the song, its words and its flowers all come from their research. Himalaya Folk has only set it on these pages.',
  },
  chapters: [
    {
      id: 'the-gift',
      title: 'The gift',
      kind: 'text',
      paragraphs: [
        'At the centre of Tenfa is the tenfach: a gift sent to someone far away, as food, as medicine, or as flowers.',
        'This is the story of one tenfach, and of why it had to be flowers.',
      ],
    },
    {
      id: 'the-shepherd',
      title: 'The shepherd',
      kind: 'text',
      figure: 'seasons',
      paragraphs: [
        'The song is in the voice of Dawa Wazir, a shepherd who kept a large flock of sheep.',
        'In winter the flocks moved down to Gunsa, the lower winter grazing. In summer they went up to Pabang, the high pastures within the village’s reach.',
        'Some say Dawa was from Kanam; others say he was from Labrang.',
      ],
    },
    {
      id: 'the-song',
      title: 'The song, verse by verse',
      kind: 'song',
      paragraphs: [
        'It is late afternoon, and Dawa’s friend is about to leave for the village. Dawa asks him to look in on his mother and father, and on the woman he loves, and to tell them he was asking after them.',
      ],
      quote: { text: 'Tell her I was asking.', cite: 'Verse 10, in Pramiti Negi’s translation' },
    },
    {
      id: 'two-flowers',
      title: 'Two flowers',
      kind: 'plates',
      paragraphs: [
        'The tenfach that goes to her is two flowers: the zangki, which the song calls Devi Zangki, and the pag.',
      ],
    },
    {
      id: 'why-flowers',
      title: 'Why flowers, not food',
      kind: 'text',
      paragraphs: [
        'Dawa wants to send her a tenfach of food, but it can’t be done: she is a Khoshnik, and because of untouchability, food could not reach her this way. So Dawa holds back from sending food.',
        'To make the unfeasible feasible, he says, there are a variety of ways. He sends flowers instead: the zangki and the pag.',
        'Dawa calls his friend gurbai, brother-in-faith. In this telling, that word stands in place of the one the song first had, which was casteist.',
      ],
    },
  ],
  verseNotes: [
    { verse: 1, term: 'Goli go hona', text: 'The refrain, sung as it is and left untranslated.' },
    { verse: 2, term: 'Gurbai', text: 'Brother-in-faith. It stands in place of the word the song first had, which was casteist.' },
    { verse: 6, term: 'Man-ban', text: 'Mother and father, said together: “mother-father”.' },
    { verse: 11, term: 'Tenfach', text: 'A gift sent to someone far away: food, medicine or flowers.' },
    { verse: 14, term: 'Khoshnik', text: 'A caste name. Because of untouchability, food could not be sent to her this way.' },
    { verse: 16, term: 'Zangki', scientific: 'Primula obtusifolia', text: 'The song calls it Devi Zangki.', plate: 'zangki' },
    { verse: 17, term: 'Pag', scientific: 'Hymenidium brunonis', text: 'Sent with the zangki, as the tenfach.', plate: 'pag' },
  ],
  plates: [
    {
      id: 'zangki',
      name: 'Zangki',
      scientific: 'Primula obtusifolia',
      inSong: 'Devi Zangki',
      note: 'A Himalayan primrose, its pale violet flowers held up on a single tall stem.',
      image: {
        src: '/folk-songs/tenfa/zangki-royle-1839-plate.webp',
        width: 960,
        height: 1280,
        alt: 'A hand-coloured botanical drawing of Primula obtusifolia: pale violet flowers with yellow eyes on a tall stem, above broad grey-green leaves and a knotted root.',
      },
      thumb: {
        src: '/folk-songs/tenfa/zangki-royle-1839-flower.webp',
        width: 400,
        height: 400,
        alt: 'Close-up of the violet zangki flowers in the 1839 drawing.',
      },
      credit: {
        text: 'Drawn for J. Forbes Royle’s Illustrations of the Botany of the Himalayan Mountains (1839), plate 77, lithograph by M. Gauci',
        source: {
          name: 'Biodiversity Heritage Library, via Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Illustrations_of_the_botany_and_other_branches_of_the_natural_history_of_the_Himalayan_Mountains_(Pl._77)_(6982100130).jpg',
        },
        license: { name: 'Public domain' },
        changes: 'Figure 1 of the plate, shown on its own.',
      },
    },
    {
      id: 'pag',
      name: 'Pag',
      scientific: 'Hymenidium brunonis',
      note: 'A plant of the carrot family, with a tight green head of buds ringed by white, green-veined bracts.',
      image: {
        src: '/folk-songs/tenfa/pag-dee-shea-himes.webp',
        width: 960,
        height: 1280,
        alt: 'Hymenidium brunonis in flower: dense green flower heads ringed with white, green-striped bracts, against a mossy log and green leaves.',
      },
      thumb: {
        src: '/folk-songs/tenfa/pag-dee-shea-himes-flower.webp',
        width: 400,
        height: 400,
        alt: 'Close-up of a pag flower head ringed with white bracts.',
      },
      credit: {
        text: 'Photographed near Khaliya, Uttarakhand, in September 2019 by Dee Shea Himes',
        source: { name: 'iNaturalist', url: 'https://www.inaturalist.org/observations/61054339' },
        license: { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
        changes: 'Resized, and cropped for the close-up.',
      },
    },
  ],
  recording: {
    by: ZEDTELLS,
    caption: 'Inder Devi sings Tenfa. Recorded by Team Zedtells.',
  },
  colophon: [
    { label: 'Sung by', value: 'Inder Devi' },
    { label: 'Recorded by', value: { team: ZEDTELLS } },
    { label: 'English translation', value: { team: ZEDTELLS, person: 'Pramiti Negi' } },
    { label: 'Story & notes', value: { team: ZEDTELLS } },
    { label: 'Hindi translation', value: 'Himalaya Folk, from Pramiti Negi’s English' },
    { label: 'Cover drawing', value: 'Himalaya Folk' },
    { label: 'Flower plates', value: 'J. Forbes Royle, 1839 (public domain); Dee Shea Himes (CC BY 4.0)' },
  ],
};

export const FOLK_STORIES: Record<string, FolkStory> = { tenfa: TENFA };

export function storyFor(slug: string): FolkStory | null {
  return FOLK_STORIES[slug] ?? null;
}

/** I, II, III… for chapter numbers. */
export function roman(n: number): string {
  const table: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, s] of table) while (n >= v) { out += s; n -= v; }
  return out;
}

/** "No. 01" */
export function issueNo(n: number): string {
  return `No. ${String(n).padStart(2, '0')}`;
}
