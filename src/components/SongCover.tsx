import { CUSTOM_COVERS } from './covers';
import SongArt from './SongArt';

/** A song's cover: its hand-drawn illustration if it has one, otherwise its automatic landscape. */
export default function SongCover({ slug, title, className }: { slug: string; title: string; className?: string }) {
  const Custom = CUSTOM_COVERS[slug];
  if (Custom) return <Custom className={className} />;
  return <SongArt seed={slug} label={`Illustration for ${title}`} className={className} />;
}
