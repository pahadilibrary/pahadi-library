import Link from 'next/link';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'About Himalaya Folk — Preserving Himalayan Folk Songs',
  description:
    'Himalaya Folk is a community-built digital archive preserving Garhwali, Kumaoni, and Pahadi folk songs from Uttarakhand with trilingual lyrics, cultural context, and a glossary of untranslatable words.',
  alternates: { canonical: 'https://himalayafolk.com/about' },
  openGraph: {
    title: 'About Himalaya Folk — Preserving Himalayan Folk Songs',
    description:
      'Himalaya Folk is a community-built digital archive preserving Garhwali, Kumaoni, and Pahadi folk songs from Uttarakhand.',
    url: 'https://himalayafolk.com/about',
    type: 'website',
    siteName: 'Himalaya Folk',
    images: [{ url: 'https://himalayafolk.com/images/og-default.jpg', width: 1200, height: 630, alt: 'Himalaya Folk — About' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Himalaya Folk — Preserving Himalayan Folk Songs',
    description: 'A community-built digital archive preserving Garhwali, Kumaoni, and Pahadi folk songs from Uttarakhand.',
    images: ['https://himalayafolk.com/images/og-default.jpg'],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Morning over the deodars */}
      <section className="hf-hero">
        <div className="hf-hero-photo" style={{ height: 'clamp(320px, 52vh, 480px)' }}>
          <img src="/images/IMG_20250606_161445494.jpg" alt="Deodar forest opening onto a misty valley" style={{ objectPosition: 'center 45%' }} />
          <div className="hf-mist" aria-hidden="true" />
          <p className="hf-hero-note">our story</p>
        </div>
        <div className="hf-hero-copy">
          <h1 className="hf-h1">About Himalaya Folk</h1>
        </div>
      </section>

      <ScrollReveal>
        <section className="hf-about-page">
          <div className="hf-wrap">
            <div className="hf-prose">
              <span className="hf-label">A note from the founder</span>
              <h2 style={{ marginTop: 12 }}>Why I built this</h2>
              <p>
                I was born in Garhwal, and I have watched the youth grow distant from the culture they came from — including myself. I am not someone who can single-handedly revive what is fading, but I can offer this generation a glimpse of Garhwali, Kumaoni, and Himalayan culture through a native eye.
              </p>
              <p>
                I have seen people struggle to understand the lyrics of the songs they grew up hearing. I struggle with them too. That is where this archive begins — with translation and context. But it will not stop there. My curiosity stretches across the broader Himalayas, which is why it is called Himalaya Folk, not just Garhwal Folk.
              </p>
              <p>
                I want to show people the richness of our folk songs, the folklore and stories we can carry with us. And I want to share my own experience of the Garhwal Himalayas — my motherland — with anyone willing to listen.
              </p>

              <p className="hf-pull">These songs are not entertainment. They are how a place remembers itself.</p>

              <p>
                This is a slow project. New songs land each week — first from Garhwal, then from Kumaon, Himachal and Kashmir — with their lyrics in their own language, translations in English and Hindi, and the stories that hold them in place.
              </p>
              <p className="hf-sign hf-hand" style={{ fontSize: 30, color: 'var(--slate-blue)', marginTop: 8 }}>— Anshul, Tehri Garhwal</p>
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
              <p>The older songs — Bajuband, Thadya, and the ones that came before the cassette.</p>
            </Link>
            <Link href="/field-notes" className="hf-soon-card">
              <span className="hf-hand">soon</span>
              <h3>Field Notes</h3>
              <p>Stories from the field, conversations with village elders, and the journeys behind each song.</p>
            </Link>
            <div className="hf-soon-card">
              <span className="hf-hand">in conversation</span>
              <h3>Advisors &amp; elders</h3>
              <p>We are building relationships with cultural elders and institutions across the Western Himalaya.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
