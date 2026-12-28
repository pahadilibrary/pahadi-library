import type { Metadata } from 'next';

const siteUrl = 'https://himalayafolk.com';

const title = 'Himalayan Folk Songs, with lyrics and translations';
const description =
  'The older folk songs of the Himalayas, sung in the villages and passed on by singing them: the words in their own language, English and Hindi beside them, and the story each one carries.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/folk-songs` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/folk-songs`,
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

export default function FolkSongsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
