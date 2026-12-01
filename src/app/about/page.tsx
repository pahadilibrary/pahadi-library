import Link from 'next/link';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';

const description =
  'Himalaya Folk collects Himalayan folk songs before they slip from memory and documents them properly — the lyrics in their own language, with translations in English and Hindi.';

export const metadata: Metadata = {
  title: 'About Himalaya Folk',
  description,
  alternates: { canonical: 'https://himalayafolk.com/about' },
  openGraph: {
    title: 'About Himalaya Folk',
    description,
    url: 'https://himalayafolk.com/about',
    type: 'website',
    siteName: 'Himalaya Folk',
    images: [{ url: 'https://himalayafolk.com/images/og-default.jpg', width: 1200, height: 630, alt: 'Himalaya Folk — About' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Himalaya Folk',
    description,
    images: ['https://himalayafolk.com/images/og-default.jpg'],
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="hf-hero">
        <div className="hf-hero-photo" style={{ height: 'clamp(320px, 52vh, 480px)' }}>
          <img src="/images/IMG_20250606_161445494.jpg" alt="Deodar forest opening onto a misty valley" style={{ objectPosition: 'center 45%' }} />
          <div className="hf-mist" aria-hidden="true" />
          <p className="hf-hero-note">why this exists</p>
        </div>
        <div className="hf-hero-copy">
          <h1 className="hf-h1">About Himalaya Folk</h1>
        </div>
      </section>

      <ScrollReveal>
        <section className="hf-about-page">
          <div className="hf-wrap">
            <div className="hf-prose">
              <h2>Why this archive exists</h2>
              <p>
                I am passionate about collecting the folk songs of the Himalayas. Many of them live only in
                people&apos;s memories, and they are slowly slipping away.
              </p>
              <p>
                Himalaya Folk is a place to collect these songs before they are lost, and to document them
                properly — the lyrics in their own language, translations in English and Hindi, and notes on
                what they mean.
              </p>
              <p>
                New songs are added regularly. If you know one that isn&apos;t here, you can{' '}
                <Link href="/contribute">share it</Link>.
              </p>
              <p className="hf-sign" style={{ fontSize: 30, color: 'var(--slate-blue)', marginTop: 8 }}>— Anshul Nautiyal</p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <section className="hf-stone" style={{ marginTop: 60 }}>
        <div className="hf-wrap">
          <span className="hf-label">Coming next</span>
          <h2 className="hf-h2" style={{ marginTop: 10 }}>Still being gathered</h2>
          <div className="hf-soon-grid">
            <Link href="/folk-songs" className="hf-soon-card">
              <span className="hf-hand">soon</span>
              <h3>Folk Songs</h3>
              <p>The older songs — the traditions that came before the cassette.</p>
            </Link>
            <Link href="/field-notes" className="hf-soon-card">
              <span className="hf-hand">soon</span>
              <h3>Field Notes</h3>
              <p>Stories from the hills, open for anyone to write.</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
