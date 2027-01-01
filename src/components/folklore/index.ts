import type { ComponentType } from 'react';
import PokhuVeerBanner from './PokhuVeerBanner';
import PokhuVeerPoster from './PokhuVeerPoster';
import KarnMaharajBanner from './KarnMaharajBanner';
import KarnMaharajPoster from './KarnMaharajPoster';
import { POKHU_VEER_TALE_ART } from './pokhu-veer/TaleArt';
import { KARN_MAHARAJ_TALE_ART } from './karn-maharaj/TaleArt';

interface ArtProps {
  className?: string;
  /** Speak the description to screen readers (off when the image is decorative) */
  title?: boolean;
}

/** Each deity's art: a wide banner for its page, a square poster for its card */
export const DEITY_ART: Record<string, { Banner: ComponentType<ArtProps>; Poster: ComponentType<ArtProps> }> = {
  'pokhu-veer': { Banner: PokhuVeerBanner, Poster: PokhuVeerPoster },
  'karn-maharaj': { Banner: KarnMaharajBanner, Poster: KarnMaharajPoster },
};

/** The pictures for each deity's story, by the chapter's art key */
export const TALE_ART: Record<string, Record<string, ComponentType<{ className?: string }>>> = {
  'pokhu-veer': POKHU_VEER_TALE_ART,
  'karn-maharaj': KARN_MAHARAJ_TALE_ART,
};
