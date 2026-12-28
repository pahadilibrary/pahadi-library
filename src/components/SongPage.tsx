import type { ReactNode } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { Song } from '@/lib/types';
import { languageOf } from '@/lib/regions';
import { songHref } from '@/lib/folk';
import { creditsFor, isTeamCredit } from '@/lib/song-credits';
import LyricsView from '@/components/LyricsView';
import SongCard from '@/components/SongCard';
import SongCover from '@/components/SongCover';
import { ListenButton, ListenCover, ListenProvider } from '@/components/SongPlayer';
import { coverAccent } from '@/components/covers';
import ReviewVideo from '@/components/ReviewVideo';
import { reviewFor } from '@/lib/song-reviews';
import { hasListen } from '@/lib/media';
import { jsonLd as safeJsonLd } from '@/lib/validate';

const siteUrl = 'https://himalayafolk.com';

const LANG_CODES: Record<string, string> = {
  Garhwali: 'gbm', Kumaoni: 'kfy', Jaunsari: 'jns', Kashmiri: 'ks', Dogri: 'doi',
  Kangri: 'xnr', Mandeali: 'mjl', Kinnauri: 'kfk', Mahasuvi: 'bfz', Nepali: 'ne',
};

/** The part of the site a song page belongs to: Songs, or Folk Songs. */
export interface SongSection {
  name: string;
  href: string;
  back: string;
}

export const SONGS_SECTION: SongSection = { name: 'Songs', href: '/songs', back: '← All songs' };
export const FOLK_SECTION: SongSection = { name: 'Folk Songs', href: '/folk-songs', back: '← All folk songs' };

export function songMetadata(song: Song): Metadata {
  const originalLang = languageOf(song);
  const title = `${song.title} lyrics in ${originalLang}, English & Hindi`;
  const place = [song.region, song.district].filter(Boolean).join(', ');
  const description = `${song.title}${song.artist ? ` by ${song.artist}` : ''} is a ${(song.occasion || '').toLowerCase()} ${originalLang} song${place ? ` from ${place}` : ''}. Read the original ${originalLang} lyrics with English & Hindi translations, cultural context, and a glossary of untranslatable Himalayan words.`.replace(/\s+/g, ' ');
  const url = `${siteUrl}${songHref(song.slug)}`;

  return {
    title,
    description,
    keywords: [
      song.title,
      song.title_devanagari,
      `${song.title} lyrics`,
      `${song.title} lyrics in ${originalLang}`,
      `${song.title} meaning`,
      `${song.title} translation`,
      `${song.title} ${originalLang} lyrics`,
      `${originalLang} ${song.occasion.toLowerCase()} song`,
      `${song.region} folk song`,
      `${song.occasion} song Uttarakhand`,
      `${originalLang} folk song lyrics`,
      'Uttarakhand folk music',
      'Himalayan folk song',
    ],
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      images: song.image ? [{ url: song.image, width: 1200, height: 630, alt: `${song.title} — ${originalLang} folk song` }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: song.image ? [song.image] : [],
    },
    alternates: {
      canonical: url,
    },
  };
}

/** A song's page: its cover and facts, the lyrics reader, the glossary, the story, and more songs. */
export default function SongPage({
  song,
  section,
  related,
  relatedHeading = 'More songs',
  relatedLink = { href: '/songs', label: 'All songs →' },
  autoStart = false,
}: {
  song: Song;
  section: SongSection;
  related: Song[];
  relatedHeading?: string;
  relatedLink?: { href: string; label: string };
  autoStart?: boolean;
}) {
  // Language the admin set for this song, or a guess from the region
  const originalLang = languageOf(song);
  const langCode = LANG_CODES[originalLang] ?? 'hi';
  const credits = creditsFor(song.slug);

  const songUrl = `${siteUrl}${songHref(song.slug)}`;
  const facts: { label: string; value: ReactNode }[] = [
    { label: 'Language', value: originalLang },
    { label: 'Region', value: song.region },
    { label: 'District', value: song.district },
    { label: 'Sung at', value: song.occasion },
    { label: 'Shared by', value: [song.contributor_name, song.contributor_village].filter(Boolean).join(', ') },
  ].filter((f) => f.value && f.value.trim());
  for (const c of credits) {
    const team = c.team ? <a href={c.team.url} target="_blank" rel="noopener noreferrer">{c.team.name}</a> : null;
    facts.push({
      label: c.label,
      value: !team ? c.name : isTeamCredit(c) ? <>Team {team}</> : <>{c.name} (Team {team})</>,
    });
  }

  // JSON-LD structured data for search engines
  const translator = credits.find((c) => /translat/i.test(c.label));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicComposition',
    name: song.title,
    alternateName: song.title_devanagari,
    description: song.cultural_context || `A ${originalLang} folk song from ${song.region || 'the Western Himalaya'}.`,
    genre: `${originalLang} Folk`,
    inLanguage: langCode,
    lyrics: song.lyrics_original ? {
      '@type': 'CreativeWork',
      text: song.lyrics_original,
      inLanguage: langCode,
    } : undefined,
    image: song.image || undefined,
    composer: song.artist ? { '@type': 'Person', name: song.artist } : undefined,
    translator: translator ? {
      '@type': 'Person',
      name: translator.name,
      affiliation: translator.team ? { '@type': 'Organization', name: translator.team.name, url: translator.team.url } : undefined,
    } : undefined,
    contributor: song.contributor_name ? {
      '@type': 'Person',
      name: song.contributor_name,
      address: song.contributor_village,
    } : undefined,
    spatialCoverage: {
      '@type': 'Place',
      name: [song.district, song.region, 'India'].filter(Boolean).join(', '),
    },
    isPartOf: {
      '@type': 'MusicPlaylist',
      name: 'Himalaya Folk',
      url: siteUrl,
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: section.name, item: `${siteUrl}${section.href}` },
      { '@type': 'ListItem', position: 3, name: song.title, item: songUrl },
    ],
  };

  const seal = coverAccent(song.slug);
  const review = reviewFor(song.slug);
  const hero = (
    <div className="hf-wrap">
      <div className="hf-song-cover">
        <ListenCover color={seal.color} ink={seal.ink}>
          <div className="hf-card-mat">
            <SongCover slug={song.slug} title={song.title} className="hf-card-art" />
          </div>
        </ListenCover>
      </div>
      <div className="hf-song-info">
        <Link href={section.href} className="hf-label" style={{ textDecoration: 'none' }}>{section.back}</Link>
        <h1>{song.title.trim()}</h1>
        {song.artist?.trim() ? <p className="hf-song-artist">{song.artist.trim()}</p> : null}
        <ListenButton />
        {facts.length > 0 && (
          <dl className="hf-song-facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />

      {/* The song's own cover, mounted, with itself blurred into mist behind */}
      <section className="hf-song-hero">
        <div className="hf-song-backdrop" aria-hidden="true">
          <SongCover slug={song.slug} title={song.title} />
        </div>
        {hasListen(song.audio_url) ? (
          <ListenProvider url={song.audio_url.trim()} title={song.title.trim()} artist={song.artist} autoStart={autoStart}>
            {hero}
          </ListenProvider>
        ) : (
          hero
        )}
      </section>

      <div className="hf-song-body">
        <div className="hf-wrap">
          {(song.lyrics_original || song.lyrics_english || song.lyrics_hindi) && (
            <LyricsView
              original={song.lyrics_original}
              english={song.lyrics_english}
              hindi={song.lyrics_hindi}
              originalLabel={originalLang}
            />
          )}

          {/* Words that don't translate — margin notes */}
          {song.glossary && song.glossary.length > 0 && (
            <section className="hf-words" aria-labelledby="words-heading">
              <span className="hf-label">Glossary</span>
              <h2 id="words-heading" className="hf-h2" style={{ marginTop: 10, fontSize: 'clamp(34px, 4vw, 48px)' }}>
                Words that don&apos;t translate
              </h2>
              <div className="hf-words-grid">
                {song.glossary.map((entry, i) => (
                  <div key={i} className="hf-word">
                    <p className="hf-word-term">{entry.transliteration || entry.word}</p>
                    <p className="hf-word-meaning">{entry.meaning}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* The story behind the song */}
          {song.cultural_context?.trim() && (
            <section className="hf-story" aria-labelledby="story-heading">
              <div className="hf-story-side">
                <span className="hf-label">The story</span>
                <h2 id="story-heading" className="hf-h2" style={{ fontSize: 'clamp(34px, 4vw, 48px)' }}>Behind the song</h2>
                <p className="hf-hand">when it&apos;s sung, and why</p>
              </div>
              <div className="hf-story-text">{song.cultural_context.trim()}</div>
            </section>
          )}

          {/* Someone else's video review of the song */}
          {review && (
            <section className="hf-story hf-review" aria-labelledby="review-heading">
              <div className="hf-story-side">
                <span className="hf-label">A closer look</span>
                <h2 id="review-heading" className="hf-h2" style={{ fontSize: 'clamp(34px, 4vw, 48px)' }}>The song, explained</h2>
                <p className="hf-review-note">
                  For a detailed review, visit {review.by}&apos;s YouTube channel,{' '}
                  <a href={review.channelUrl} target="_blank" rel="noopener noreferrer">{review.channel}</a>.
                </p>
              </div>
              <ReviewVideo videoId={review.videoId} title={review.videoTitle} />
            </section>
          )}

          <div className="hf-share">
            <p className="hf-hand">pass it on to someone from home</p>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${song.title.trim()} — lyrics and translation on Himalaya Folk: ${songUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hf-btn hf-btn--ghost"
            >
              Share on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <>
          <div className="hf-roof" aria-hidden="true" />
          <section className="hf-wool">
            <div className="hf-wrap">
              <div className="hf-section-head">
                <div>
                  <span className="hf-label">Keep listening</span>
                  <h2 className="hf-h2">{relatedHeading}</h2>
                </div>
                <Link href={relatedLink.href} className="hf-link">{relatedLink.label}</Link>
              </div>
              <div className="hf-grid">
                {related.map((r) => (
                  <SongCard key={r.slug} song={r} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
