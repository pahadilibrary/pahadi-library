import type { Metadata } from 'next';
import Link from 'next/link';
import StoryForm from '@/components/contribute/StoryForm';

const siteUrl = 'https://himalayafolk.com';
const title = 'Share a folk story or lore';
const description =
  'Share the lore of your village devta, a place, a fair or a hero, the way your village tells it. Write it in Hindi or English and in your own language. Nothing is required.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/contribute/story` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/contribute/story`,
    type: 'website',
    siteName: 'Himalaya Folk',
    images: [{ url: `${siteUrl}/images/og-default.jpg`, width: 1200, height: 630, alt: 'Share a story with Himalaya Folk' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`${siteUrl}/images/og-default.jpg`] },
};

export default function ContributeStoryPage() {
  return (
    <>
      <section className="hf-page-head cb-head">
        <div className="hf-wrap">
          <Link href="/contribute" className="lore-back">← Contribute</Link>
          <span className="hf-label">Share a story</span>
          <h1 className="hf-h1">Tell us a story</h1>
          <p className="hf-lede">
            The lore of a devta, a place, a fair, a hero or a ghost, as your village tells it. Nothing here is required: write as
            much or as little as you like, in whatever words come easily.
          </p>
          <p className="hf-hand cb-head-note" aria-hidden="true">the way it was told to you</p>
        </div>
      </section>
      <div className="hf-roof" aria-hidden="true" />
      <section className="hf-wool cb-sheet-band">
        <div className="hf-wrap">
          <div className="cb-sheet">
            <StoryForm />
          </div>
        </div>
      </section>
    </>
  );
}
