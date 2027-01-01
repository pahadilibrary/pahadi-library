import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Song } from '@/lib/types';
import { languageOf } from '@/lib/regions';
import { songHref } from '@/lib/folk';
import { creditsFor } from '@/lib/song-credits';
import { issueNo, roman, type CreditLine, type FolkStory, type StoryChapter, type StoryPlate } from '@/lib/folk-stories';
import { hasListen, youtubeId } from '@/lib/media';
import { jsonLd as safeJsonLd } from '@/lib/validate';
import SongCover from '@/components/SongCover';
import SongCard from '@/components/SongCard';
import ReviewVideo from '@/components/ReviewVideo';
import { ListenButton, ListenCover, ListenProvider } from '@/components/SongPlayer';
import { coverAccent } from '@/components/covers';
import VerseReader from './VerseReader';
import SeasonsFigure from './SeasonsFigure';

const siteUrl = 'https://himalayafolk.com';

const LANG_CODES: Record<string, string> = {
  Garhwali: 'gbm', Kumaoni: 'kfy', Jaunsari: 'jns', Kashmiri: 'ks', Dogri: 'doi',
  Kangri: 'xnr', Mandeali: 'mjl', Kinnauri: 'kfk', Mahasuvi: 'bfz', Nepali: 'ne',
};

function TeamLink({ team }: { team: { name: string; url: string } }) {
  return (
    <a href={team.url} target="_blank" rel="noopener noreferrer">
      Team {team.name}
    </a>
  );
}

/** A small sprig drawn above each chapter's title. */
function Sprig() {
  return (
    <svg className="fs-sprig" viewBox="0 0 120 24" aria-hidden="true">
      <path d="M8 12 H48 M72 12 H112" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <path d="M60 20 C60 14 60 9 60 4" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M60 15 C55 13 52 10 51 6 C56 7 59 10 60 15 Z M60 12 C65 10 68 7 69 3 C64 4 61 7 60 12 Z" fill="currentColor" />
      <circle cx="60" cy="3.5" r="2.4" fill="#8A7CC0" />
    </svg>
  );
}

function Paragraphs({ paragraphs, dropCap }: { paragraphs: string[]; dropCap?: boolean }) {
  return (
    <div className={`fs-prose${dropCap ? ' has-dropcap' : ''}`}>
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function Plate({ plate, n }: { plate: StoryPlate; n: number }) {
  const c = plate.credit;
  return (
    <figure id={`plate-${plate.id}`} className="fs-plate">
      <div className="fs-plate-frame">
        <Image
          src={plate.image.src}
          width={plate.image.width}
          height={plate.image.height}
          alt={plate.image.alt}
          sizes="(max-width: 760px) 86vw, 420px"
        />
      </div>
      <figcaption className="fs-plate-cap">
        <span className="fs-plate-no">Plate {roman(n)}</span>
        <span className="fs-plate-name">{plate.name}</span>
        {plate.scientific ? <em className="fs-plate-sci">{plate.scientific}</em> : null}
        {plate.inSong ? <span className="fs-plate-insong">called {plate.inSong} in the song</span> : null}
        <span className="fs-plate-note">{plate.note}</span>
        <span className="fs-plate-credit">
          {c.text}. <a href={c.source.url} target="_blank" rel="noopener noreferrer">{c.source.name}</a>
          {' · '}
          {c.license.url ? (
            <a href={c.license.url} target="_blank" rel="noopener noreferrer license">{c.license.name}</a>
          ) : (
            c.license.name
          )}
          {c.changes ? <> · {c.changes}</> : null}
        </span>
      </figcaption>
    </figure>
  );
}

function creditValue(v: CreditLine['value']): ReactNode {
  if (typeof v === 'string') return v;
  return v.person ? (
    <>
      {v.person}, <TeamLink team={v.team} />
    </>
  ) : (
    <TeamLink team={v.team} />
  );
}

/**
 * A folk song laid out as a storybook: the opening page, a thank-you to the
 * people the story comes from, the contents, the chapters (the song itself
 * verse by verse among them), the plates, the recording, and the colophon.
 */
export default function FolkStoryPage({
  song,
  story,
  related,
  relatedHeading,
  relatedLink,
  nextSong,
  autoStart = false,
}: {
  song: Song;
  story: FolkStory;
  related: Song[];
  relatedHeading: string;
  relatedLink: { href: string; label: string };
  /** The next folk song in the book, if there is one yet */
  nextSong?: Song | null;
  autoStart?: boolean;
}) {
  const title = song.title.trim();
  const artist = song.artist?.trim();
  const lang = languageOf(song);
  const langCode = LANG_CODES[lang] ?? 'hi';
  const url = `${siteUrl}${songHref(song.slug)}`;
  const seal = coverAccent(song.slug);
  const team = story.from.team;
  const translator = creditsFor(song.slug).find((c) => /translat/i.test(c.label));
  const videoId = youtubeId(song.audio_url);
  const thumbs = Object.fromEntries(story.plates.map((p) => [p.id, p.thumb]));

  const contents = [
    ...story.chapters.map((c, i) => ({ id: c.id, no: roman(i + 1), title: c.title })),
    ...(story.recording && videoId ? [{ id: 'the-recording', no: '', title: 'The recording' }] : []),
    { id: 'credits', no: '', title: 'Who made this' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicComposition',
    name: title,
    alternateName: song.title_devanagari || undefined,
    description: story.dek,
    genre: `${lang} Folk`,
    inLanguage: langCode,
    lyrics: song.lyrics_original ? { '@type': 'CreativeWork', text: song.lyrics_original, inLanguage: langCode } : undefined,
    translator: translator
      ? {
          '@type': 'Person',
          name: translator.name,
          affiliation: translator.team ? { '@type': 'Organization', name: translator.team.name, url: translator.team.url } : undefined,
        }
      : undefined,
    contributor: { '@type': 'Organization', name: team.name, url: team.url },
    recordedAs: videoId
      ? {
          '@type': 'MusicRecording',
          name: title,
          byArtist: artist ? { '@type': 'Person', name: artist } : undefined,
          producer: { '@type': 'Organization', name: team.name, url: team.url },
          url: `https://www.youtube.com/watch?v=${videoId}`,
        }
      : undefined,
    image: story.plates.map((p) => `${siteUrl}${p.image.src}`),
    spatialCoverage: { '@type': 'Place', name: [song.district, 'India'].filter(Boolean).join(', ') },
    isPartOf: { '@type': 'MusicPlaylist', name: 'Himalaya Folk: Folk Songs', url: `${siteUrl}/folk-songs` },
    url,
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Folk Songs', item: `${siteUrl}/folk-songs` },
      { '@type': 'ListItem', position: 3, name: title, item: url },
    ],
  };

  function chapterBody(c: StoryChapter, i: number) {
    return (
      <>
        <Paragraphs paragraphs={c.paragraphs} dropCap={i === 0 || c.kind === 'text'} />
        {c.quote ? (
          <blockquote className="fs-quote">
            <p>“{c.quote.text}”</p>
            <cite>{c.quote.cite}</cite>
          </blockquote>
        ) : null}
        {c.figure === 'seasons' ? <SeasonsFigure /> : null}
        {c.kind === 'song' && song.lyrics_original?.trim() ? (
          <>
            {hasListen(song.audio_url) ? (
              <div className="fs-listen-along">
                <ListenButton />
              </div>
            ) : null}
            <VerseReader
              original={song.lyrics_original}
              english={song.lyrics_english}
              hindi={song.lyrics_hindi}
              originalLabel={lang}
              originalLang={langCode}
              notes={story.verseNotes}
              thumbs={thumbs}
            />
            {translator ? (
              <p className="fs-verses-credit">
                English translation by {translator.name}
                {translator.team ? <>, <TeamLink team={translator.team} /></> : null}. Hindi by Himalaya Folk, from the English.
              </p>
            ) : null}
          </>
        ) : null}
        {c.kind === 'plates' ? (
          <div className="fs-plates">
            {story.plates.map((p, j) => (
              <Plate key={p.id} plate={p} n={j + 1} />
            ))}
          </div>
        ) : null}
      </>
    );
  }

  const book = (
    <article className="fs-book">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />

      {/* The opening page */}
      <header className="fs-open">
        <div className="hf-song-backdrop" aria-hidden="true">
          <SongCover slug={song.slug} title={title} />
        </div>
        <div className="hf-wrap fs-folio">
          <Link href="/folk-songs" className="fs-folio-back">← All folk songs</Link>
          <span className="fs-folio-issue">Folk Songs · {issueNo(story.number)}</span>
          <span className="fs-folio-lang">{[lang, song.district?.trim()].filter(Boolean).join(' · ')}</span>
        </div>
        <div className="hf-wrap fs-open-grid">
          <div className="fs-open-cover">
            <ListenCover color={seal.color} ink={seal.ink}>
              <div className="hf-card-mat">
                <SongCover slug={song.slug} title={title} className="hf-card-art" />
              </div>
            </ListenCover>
          </div>
          <div className="fs-open-text">
            <span className="hf-label">A folk song{song.district?.trim() ? ` from ${song.district.trim()}` : ''}</span>
            <h1 className="fs-title">{title}</h1>
            <p className="fs-dek">{story.dek}</p>
            <p className="fs-byline">
              {artist ? (
                <span>
                  Sung by <strong>{artist}</strong>
                </span>
              ) : null}
              <span>
                {story.from.did} by <TeamLink team={team} />
              </span>
            </p>
            <ListenButton />
          </div>
        </div>
      </header>

      {/* With thanks: the people this story comes from */}
      <aside className="hf-wrap fs-thanks" aria-labelledby="fs-thanks-title">
        <div className="fs-thanks-card">
          <p className="hf-hand fs-thanks-hand">with thanks to</p>
          <h2 id="fs-thanks-title" className="fs-thanks-title">Team {team.name}</h2>
          <p className="fs-thanks-text">{story.from.note}</p>
          <a href={team.url} target="_blank" rel="noopener noreferrer" className="hf-btn hf-btn--deodar">
            Visit {team.name} ↗
          </a>
        </div>
      </aside>

      {/* Contents */}
      <nav className="hf-wrap fs-contents" aria-labelledby="fs-contents-title">
        <h2 id="fs-contents-title" className="hf-label">In this story</h2>
        <ol>
          {contents.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`}>
                <span className="fs-contents-no">{c.no}</span>
                <span className="fs-contents-title">{c.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* The chapters */}
      {story.chapters.map((c, i) => (
        <section key={c.id} id={c.id} className={`fs-chapter fs-chapter--${c.kind}`} aria-labelledby={`${c.id}-title`}>
          <div className="hf-wrap">
            <header className="fs-chapter-head">
              <Sprig />
              <span className="fs-chapter-no">Chapter {roman(i + 1)}</span>
              <h2 id={`${c.id}-title`} className="fs-chapter-title">{c.title}</h2>
            </header>
            {chapterBody(c, i)}
          </div>
        </section>
      ))}

      {/* The recording */}
      {story.recording && videoId ? (
        <section id="the-recording" className="fs-chapter fs-chapter--recording" aria-labelledby="the-recording-title">
          <div className="hf-wrap">
            <header className="fs-chapter-head">
              <Sprig />
              <span className="fs-chapter-no">Afterword</span>
              <h2 id="the-recording-title" className="fs-chapter-title">The recording</h2>
            </header>
            <div className="fs-recording">
              <ReviewVideo videoId={videoId} title={`${title}${artist ? `, sung by ${artist}` : ''}`} kind="recording" />
              <p className="fs-recording-cap">
                {story.recording.caption}{' '}
                <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {/* The colophon */}
      <section id="credits" className="hf-wrap fs-colophon" aria-labelledby="credits-title">
        <div className="fs-colophon-card">
          <p className="hf-hand fs-colophon-hand">who made this</p>
          <h2 id="credits-title" className="fs-colophon-title">{title}</h2>
          <dl className="fs-colophon-list">
            {story.colophon.map((line) => (
              <div key={line.label}>
                <dt>{line.label}</dt>
                <dd>{creditValue(line.value)}</dd>
              </div>
            ))}
          </dl>
          <div className="fs-colophon-actions">
            <a href={team.url} target="_blank" rel="noopener noreferrer" className="hf-btn hf-btn--deodar">
              Visit {team.name} ↗
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${title}: a ${lang} folk song, with its story. From Team ${team.name}, on Himalaya Folk: ${url}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hf-btn hf-btn--ghost"
            >
              Share on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Turn the page */}
      <section className="hf-wrap fs-next" aria-labelledby="fs-next-title">
        <p className="hf-hand fs-next-hand">turn the page</p>
        <span className="hf-label">Next in Folk Songs · {issueNo(story.number + 1)}</span>
        {nextSong ? (
          <h2 id="fs-next-title" className="fs-next-title">
            <Link href={songHref(nextSong.slug)}>{nextSong.title.trim()}</Link>
          </h2>
        ) : (
          <>
            <h2 id="fs-next-title" className="fs-next-title">Still being gathered</h2>
            <p className="fs-next-text">Know an old song from your village? It could be the next one in this book.</p>
            <Link href="/contribute/song" className="hf-btn hf-btn--ghost">Share a song</Link>
          </>
        )}
      </section>

      {related.length > 0 ? (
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
      ) : null}
    </article>
  );

  return hasListen(song.audio_url) ? (
    <ListenProvider url={song.audio_url.trim()} title={title} artist={song.artist} autoStart={autoStart}>
      {book}
    </ListenProvider>
  ) : (
    book
  );
}
