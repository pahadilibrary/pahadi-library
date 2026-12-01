import type { Metadata } from 'next';

const siteUrl = 'https://himalayafolk.com';

const description =
  'The older folk songs of the Himalayas — sung in courtyards, at fairs and around the hearth, passed down without ever being recorded. Coming soon.';

export const metadata: Metadata = {
  title: 'Folk Songs — Coming Soon',
  description,
  alternates: { canonical: `${siteUrl}/folk-songs` },
  openGraph: {
    title: 'Folk Songs — Coming Soon',
    description,
    url: `${siteUrl}/folk-songs`,
    type: 'website',
    siteName: 'Himalaya Folk',
    images: [{ url: `${siteUrl}/images/og-default.jpg`, width: 1200, height: 630, alt: 'Himalaya Folk' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Folk Songs — Coming Soon',
    description,
    images: [`${siteUrl}/images/og-default.jpg`],
  },
};

export default function FolkSongsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
