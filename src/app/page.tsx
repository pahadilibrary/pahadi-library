import Link from 'next/link';
import { getArchiveSongs } from '@/lib/songs-db';
import ScrollReveal from '@/components/ScrollReveal';
import RangeArt from '@/components/RangeArt';
import SongCard from '@/components/SongCard';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  // Newest first, so the latest songs added lead the page
  const allSongs = await getArchiveSongs();
  const latest = allSongs.slice(0, 6);

  return (
    <>
      {/* Morning — mist over the deodars */}
      <section className="hf-hero">
        <div className="hf-hero-photo">
          <img src="/images/IMG_20250606_161811543.jpg" alt="Deodar slopes fading into misty ridges" />
          <div className="hf-mist" aria-hidden="true" />
          <p className="hf-hero-note">songs from the hills, written down so they stay</p>
        </div>
        <div className="hf-hero-copy">
          <h1 className="hf-h1">Echoes of the Himalayas</h1>
          <p className="hf-lede">
            Folk songs from the Himalayas — the lyrics in their own language, what they mean in
            English and Hindi, and the lives they were sung about.
          </p>
          <div className="hf-hero-actions">
            <Link href="/songs" className="hf-btn hf-btn--deodar">Explore the songs</Link>
            <Link href="/about" className="hf-btn hf-btn--ghost">Why this archive</Link>
          </div>
          <p className="hf-regions-line">Himalayas</p>
        </div>
      </section>

      <ScrollReveal>
        <section className="hf-epigraph">
          <p>
            From our motherland to you. Himalaya Folk gathers the songs, stories and silences of these
            mountains — and remembers them before they slip from living memory.
          </p>
        </section>
      </ScrollReveal>

      {/* The range */}
      <ScrollReveal>
        <section className="hf-valleys">
          <div className="hf-wrap">
            <span className="hf-label" style={{ marginBottom: 22 }}>Across the Western Himalaya</span>
            <RangeArt />
          </div>
        </section>
      </ScrollReveal>

      {/* Midday — songs under the slate roof */}
      <div className="hf-roof" aria-hidden="true" />
      <section className="hf-wool">
        <div className="hf-wrap">
          <div className="hf-section-head">
            <div>
              <span className="hf-label">From the archive</span>
              <h2 className="hf-h2">Songs</h2>
            </div>
            <Link href="/songs" className="hf-link">All {allSongs.length} songs →</Link>
          </div>

          <div className="hf-grid">
            {latest.map((song, i) => (
              // Catalogue number: the first song ever added is No. 01, so the newest carries the highest
              <SongCard key={song.slug} song={song} index={allSongs.length - 1 - i} />
            ))}
          </div>
        </div>
      </section>

      {/* Stone — still being gathered */}
      <section className="hf-stone">
        <div className="hf-wrap">
          <span className="hf-label">Growing slowly</span>
          <h2 className="hf-h2" style={{ marginTop: 10 }}>Still being gathered</h2>
          <div className="hf-soon-grid">
            <Link href="/folk-songs" className="hf-soon-card">
              <span className="hf-hand">just begun</span>
              <h3>Folk Songs</h3>
              <p>The older songs, sung in the villages and passed on by singing them.</p>
            </Link>
            <Link href="/field-notes" className="hf-soon-card">
              <span className="hf-hand">soon</span>
              <h3>Field Notes</h3>
              <p>Stories from the villages, footpaths and fairs of the Himalayas — open for anyone to write.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Afternoon — why this exists */}
      <ScrollReveal>
        <section className="hf-about">
          <div className="hf-wrap hf-about-inner">
            <div className="hf-about-photo">
              <img src="/images/IMG_20250412_100255056.jpg" alt="Mist over the ridges, seen past a slate-roofed house" />
            </div>
            <div className="hf-about-text">
              <span className="hf-label">About</span>
              <h2 className="hf-h2">Why this archive?</h2>
              <p>
                Many Himalayan folk songs live only in people&apos;s memories, and they are slowly slipping
                away. This archive collects them and documents them properly in one place — the lyrics in their
                own language, with translations in English and Hindi.
              </p>
              <div>
                <Link href="/about" className="hf-link">Read more →</Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}
