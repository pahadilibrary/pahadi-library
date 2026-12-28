'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { StoryImage, VerseNote } from '@/lib/folk-stories';

type Lang = 'english' | 'hindi';

/** Split lyrics into verses at blank lines; each verse a list of lines. */
function verses(text?: string | null): string[][] {
  if (!text?.trim()) return [];
  return text
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((v) => v.split(/\r?\n/).map((l) => l.trim()).filter(Boolean))
    .filter((v) => v.length);
}

/**
 * The song, verse by verse: the original on the left, a translation beside
 * it (English or Hindi, the reader's choice), and notes in the margin by
 * the verses they belong to.
 */
export default function VerseReader({
  original,
  english,
  hindi,
  originalLabel,
  originalLang,
  notes,
  thumbs,
}: {
  original: string;
  english?: string | null;
  hindi?: string | null;
  originalLabel: string;
  /** BCP 47 code of the original's language */
  originalLang: string;
  notes: VerseNote[];
  /** Close-ups for notes that show a plate, by plate id */
  thumbs: Record<string, StoryImage>;
}) {
  const orig = verses(original);
  const trans: Record<Lang, string[][]> = { english: verses(english), hindi: verses(hindi) };
  const langs = (['english', 'hindi'] as const).filter((l) => trans[l].length);
  const [lang, setLang] = useState<Lang | undefined>(langs[0]);
  const shown = lang ? trans[lang] : [];
  const noteAt = new Map(notes.map((n) => [n.verse, n]));
  const label = (l: Lang) => (l === 'english' ? 'English' : 'Hindi');

  return (
    <div className="fs-verses">
      <div className="fs-verses-bar">
        <span className="fs-verses-col">{originalLabel}</span>
        {langs.length > 1 ? (
          <div className="fs-verses-switch" role="group" aria-label="Translation">
            {langs.map((l) => (
              <button
                key={l}
                type="button"
                className={`fs-verses-btn${lang === l ? ' is-active' : ''}`}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
              >
                {label(l)}
              </button>
            ))}
          </div>
        ) : lang ? (
          <span className="fs-verses-col">{label(lang)}</span>
        ) : null}
        <span className="fs-verses-col fs-verses-col--notes" aria-hidden="true">Notes</span>
      </div>

      <ol className="fs-verse-list">
        {orig.map((lines, i) => {
          const n = i + 1;
          const note = noteAt.get(n);
          const thumb = note?.plate ? thumbs[note.plate] : undefined;
          return (
            <li key={n} id={`verse-${n}`} className={`fs-verse${note ? ' has-note' : ''}`}>
              <span className="fs-verse-no" aria-hidden="true">{n}</span>
              <p className="fs-verse-orig" lang={originalLang}>
                {lines.map((l, j) => (
                  <span key={j}>{l}</span>
                ))}
              </p>
              {shown[i] ? (
                <p className={`fs-verse-trans${lang === 'hindi' ? ' is-deva' : ''}`} lang={lang === 'hindi' ? 'hi' : 'en'}>
                  {shown[i].map((l, j) => (
                    <span key={j}>{l}</span>
                  ))}
                </p>
              ) : (
                <span />
              )}
              {note ? (
                <aside className="fs-verse-note" aria-label={`Note on ${note.term}`}>
                  {thumb ? (
                    <Image src={thumb.src} width={thumb.width} height={thumb.height} alt={thumb.alt} sizes="64px" className="fs-verse-thumb" />
                  ) : null}
                  <span className="fs-verse-term">{note.term}</span>
                  {note.scientific ? <em className="fs-verse-sci">{note.scientific}</em> : null}
                  <span className="fs-verse-text">{note.text}</span>
                  {note.plate ? (
                    <a className="fs-verse-more" href={`#plate-${note.plate}`}>See the plate ↓</a>
                  ) : null}
                </aside>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
