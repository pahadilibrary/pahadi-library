import Link from 'next/link';
import type { Metadata } from 'next';
import { DEITIES, languagesOf } from '@/lib/folklore';
import { DEITY_ART } from '@/components/folklore';

const siteUrl = 'https://himalayafolk.com';
const title = 'Folklore: the folk deities of the Himalayas and their stories';
const description =
  'Stories of the devtas, the folk deities of the Himalayan valleys, written down in the language each village tells them in, with English and Hindi translations.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/folklore` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/folklore`,
    type: 'website',
    siteName: 'Himalaya Folk',
    images: [{ url: `${siteUrl}/images/og-default.jpg`, width: 1200, height: 630, alt: 'Himalaya Folk' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${siteUrl}/images/og-default.jpg`],
  },
};

export default function FolklorePage() {
  return (
    <div className="lore-page">
      <div className="lore-eave" aria-hidden="true" />

      <section className="hf-page-head">
        <div className="hf-wrap">
          <span className="hf-label">Folklore</span>
          <h1 className="hf-h1">The devtas of the hills</h1>
          <p className="hf-lede">
            Stories of the folk deities, as the villages tell them, written down in the languages they were told in,
            with English and Hindi beside them.
          </p>
        </div>
      </section>

      <section className="hf-wrap lore-index" aria-label="Deities">
        <div className="hf-grid lore-grid">
          {DEITIES.map((d) => {
            const art = DEITY_ART[d.slug];
            const href = `/folklore/${d.slug}`;
            return (
              <div key={d.slug} className="hf-card">
                <div className="hf-card-matwrap">
                  <Link href={href} className="hf-card-mat" tabIndex={-1} aria-hidden="true">
                    {art ? <art.Poster className="hf-card-art" title={false} /> : <div className="hf-card-blank" />}
                  </Link>
                </div>
                <Link href={href} className="hf-card-body">
                  <span className="hf-card-no">{d.region}</span>
                  <h2 className="hf-card-title">{d.name}</h2>
                  <p className="hf-card-artist">Told in {languagesOf(d).join(' and ')}</p>
                  <span className="hf-card-more">Read the story →</span>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="hf-wrap lore-invite">
        <p className="hf-hand">a devta your village tells of?</p>
        <h2 className="hf-h2">Know a story from your village?</h2>
        <Link href="/contribute/story" className="hf-btn hf-btn--deodar">Share a story</Link>
      </section>
    </div>
  );
}
