import type { Metadata } from 'next';
import Link from 'next/link';
import SongForm from '@/components/contribute/SongForm';

const siteUrl = 'https://himalayafolk.com';
const title = 'Contribute a song';
const description =
  'Know a Garhwali, Kumaoni or Pahadi folk song? Share the lyrics as they are sung, with a Hindi or English translation if you have one, or send a correction to a song already here.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/contribute/song` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/contribute/song`,
    type: 'website',
    siteName: 'Himalaya Folk',
    images: [{ url: `${siteUrl}/images/og-default.jpg`, width: 1200, height: 630, alt: 'Share a song with Himalaya Folk' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`${siteUrl}/images/og-default.jpg`] },
};

export default function ContributeSongPage() {
  return (
    <>
      <section className="hf-page-head cb-head">
        <div className="hf-wrap">
          <Link href="/contribute" className="lore-back">← Contribute</Link>
          <span className="hf-label">Share a song</span>
          <h1 className="hf-h1">Share a song</h1>
          <p className="hf-lede">
            The words of a folk song you know, from a wedding, a fair, the fields or your own family. Found a mistake in a song
            already on the site? Send the correction here too, with a line on why.
          </p>
          <p className="hf-hand cb-head-note" aria-hidden="true">a song your grandmother sang?</p>
        </div>
      </section>
      <div className="hf-roof" aria-hidden="true" />
      <section className="hf-wool cb-sheet-band">
        <div className="hf-wrap">
          <div className="cb-sheet">
            <SongForm />
          </div>
        </div>
      </section>
    </>
  );
}
