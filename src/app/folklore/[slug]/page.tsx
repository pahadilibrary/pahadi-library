import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { DEITIES, getDeity, languagesOf } from '@/lib/folklore';
import { DEITY_ART } from '@/components/folklore';
import FolkloreReader from '@/components/folklore/FolkloreReader';
import DeityTale from '@/components/folklore/DeityTale';
import { jsonLd as safeJsonLd } from '@/lib/validate';

const siteUrl = 'https://himalayafolk.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return DEITIES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const deity = getDeity(slug);
  if (!deity) return {};
  const langs = languagesOf(deity).join(' and ');
  const title = `${deity.name}: the folklore of the ${deity.valley}, in ${langs}, English & Hindi`;
  const description = `${deity.summary} Read the story as the villages tell it, in ${langs}, with English and Hindi translations.`;
  const url = `${siteUrl}/folklore/${slug}`;
  const photo = deity.photos[0];
  return {
    title,
    description,
    keywords: [deity.name, `${deity.name} story`, `${deity.name} devta`, `${deity.name} temple`, `${deity.name} folklore`, `${deity.valley} folk deity`, 'Uttarakhand folk deity', 'Himalayan folklore'],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      siteName: 'Himalaya Folk',
      ...(photo ? { images: [{ url: `${siteUrl}${photo.src}`, width: photo.width, height: photo.height, alt: photo.alt }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function DeityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const deity = getDeity(slug);
  if (!deity) notFound();
  const art = DEITY_ART[slug];
  const url = `${siteUrl}/folklore/${slug}`;
  const versions = deity.stories.flatMap((s) => s.versions);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${deity.name}: the folklore`,
    description: deity.summary,
    about: { '@type': 'Thing', name: deity.name, description: deity.intro },
    inLanguage: ['hi', 'en'],
    contributor: versions
      .filter((v) => v.sharedBy)
      .map((v) => ({ '@type': 'Person', name: v.sharedBy, ...(v.from ? { address: v.from } : {}) })),
    image: deity.photos.map((p) => `${siteUrl}${p.src}`),
    spatialCoverage: { '@type': 'Place', name: `${deity.valley}, Uttarakhand, India` },
    isPartOf: { '@type': 'WebSite', name: 'Himalaya Folk', url: siteUrl },
    url,
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Folklore', item: `${siteUrl}/folklore` },
      { '@type': 'ListItem', position: 3, name: deity.name, item: url },
    ],
  };

  return (
    <article className="lore-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />

      <div className="lore-banner">
        {art ? <art.Banner className="lore-banner-art" /> : null}
        <div className="lore-eave" aria-hidden="true" />
      </div>

      <header className="hf-wrap lore-head">
        <Link href="/folklore" className="lore-back">← All folklore</Link>
        <span className="hf-label">{deity.valley}</span>
        <h1 className="hf-h1">{deity.name}</h1>
        <dl className="hf-song-facts lore-facts">
          {deity.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className="lore-intro">{deity.intro}</p>
        <p className="lore-note">
          <span className="hf-hand">a note</span>
          These stories are written down as they were shared. Every village tells them a little differently, and no
          version here claims to be the right one. Know another version? <Link href="/contribute">Share it</Link>.
        </p>
      </header>

      <DeityTale deity={deity} readHref="#as-told" />

      {deity.photos.length ? (
        <section className="hf-wrap lore-photos" aria-labelledby="lore-photos-heading">
          <h2 id="lore-photos-heading" className="hf-label">The temple</h2>
          <div className="lore-photo-row">
            {deity.photos.map((p) => (
              <figure key={p.src} className="lore-photo">
                <Image src={p.src} width={p.width} height={p.height} alt={p.alt} sizes="(max-width: 720px) 72vw, 360px" />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <div className="hf-wrap lore-as-told" id="as-told">
        <FolkloreReader stories={deity.stories} />
      </div>

      <section className="hf-wrap lore-invite">
        <p className="hf-hand">is it told differently in your village?</p>
        <h2 className="hf-h2">Share your version</h2>
        <Link href="/contribute" className="hf-btn hf-btn--deodar">Share a story</Link>
      </section>
    </article>
  );
}
