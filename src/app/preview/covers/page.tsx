import type { Metadata } from 'next';
import { getAllSongsFromDB } from '@/lib/songs-db';
import SongArt from '@/components/SongArt';
import { CUSTOM_COVERS } from '@/components/covers';
import JidyeriGhasyariCover from '@/components/covers/JidyeriGhasyari';

export const dynamic = 'force-dynamic';

// A private comparison page — not linked anywhere, kept out of search
export const metadata: Metadata = {
  title: 'Cover preview',
  robots: { index: false, follow: false },
};

export default async function CoverPreviewPage() {
  const songs = await getAllSongsFromDB();

  return (
    <>
      <section className="hf-page-head">
        <div className="hf-wrap">
          <span className="hf-label">Preview</span>
          <h1 className="hf-h1">Song covers</h1>
          <p className="hf-lede">
            The first hand-drawn cover, full size. Below, every song as it would appear on the cards.
          </p>
          <div className="hf-card-mat" style={{ maxWidth: 560, marginTop: 24 }}>
            <JidyeriGhasyariCover className="hf-card-art" />
          </div>
        </div>
      </section>

      <div className="hf-roof" aria-hidden="true" />
      <section className="hf-wool">
        <div className="hf-wrap">
          <div className="hf-grid">
            {songs.map((song) => {
              const Custom = CUSTOM_COVERS[song.slug];
              return (
                <div key={song.slug} className="hf-card">
                  <div className="hf-card-mat">
                    {Custom ? <Custom className="hf-card-art" /> : <SongArt seed={song.slug} className="hf-card-art" />}
                  </div>
                  <div className="hf-card-body">
                    <h3 className="hf-card-title">{song.title.trim()}</h3>
                    {song.artist?.trim() ? <p className="hf-card-artist">{song.artist.trim()}</p> : null}
                    <span className="hf-card-more">{Custom ? 'Hand-drawn cover' : 'Automatic landscape'}</span>
                  </div>
                  {song.image ? (
                    <div className="hf-preview-old">
                      <img src={song.image} alt={`Current poster for ${song.title}`} />
                      <span>current poster</span>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
