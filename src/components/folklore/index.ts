import type { ComponentType } from 'react';
import PokhuVeerBanner from './PokhuVeerBanner';
import PokhuVeerPoster from './PokhuVeerPoster';

interface ArtProps {
  className?: string;
  /** Speak the description to screen readers (off when the image is decorative) */
  title?: boolean;
}

/** Each deity's art: a wide banner for its page, a square poster for its card */
export const DEITY_ART: Record<string, { Banner: ComponentType<ArtProps>; Poster: ComponentType<ArtProps> }> = {
  'pokhu-veer': { Banner: PokhuVeerBanner, Poster: PokhuVeerPoster },
};
