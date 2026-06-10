'use client';

import { useState } from 'react';

interface Props {
  original?: string | null;
  english?: string | null;
  hindi?: string | null;
  originalLabel: string;
}

/** Split lyrics into stanzas on blank lines */
function splitStanzas(text: string): string[] {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function LyricsView({ original, english, hindi, originalLabel }: Props) {
  const translations = [
    english ? { key: 'english', label: 'English', text: english } : null,
    hindi ? { key: 'hindi', label: 'हिन्दी', text: hindi } : null,
  ].filter(Boolean) as { key: string; label: string; text: string }[];

  const [activeKey, setActiveKey] = useState(translations[0]?.key ?? '');
  const active = translations.find((t) => t.key === activeKey) ?? translations[0];

  const originalStanzas = original ? splitStanzas(original) : [];
  const translationStanzas = active ? splitStanzas(active.text) : [];
  // Pair stanza-by-stanza only when the verse counts line up — otherwise pairing would mislead
  const aligned =
    originalStanzas.length > 0 &&
    translationStanzas.length === originalStanzas.length;

  return (
    <>
      {/* Desktop — side-by-side columns */}
      <div className="lyrics-columns lyrics-desktop">
        {original && (
          <div className="lyrics-column">
            <h3>{originalLabel}</h3>
            <div className="lyrics-text">{original}</div>
          </div>
        )}
        {english && (
          <div className="lyrics-column">
            <h3>English</h3>
            <div className="lyrics-text">{english}</div>
          </div>
        )}
        {hindi && (
          <div className="lyrics-column">
            <h3>Hindi</h3>
            <div className="lyrics-text">{hindi}</div>
          </div>
        )}
      </div>

      {/* Mobile — verse-paired reading */}
      <div className="lyrics-mobile">
        {translations.length > 0 && original && (
          <div className="lyrics-tabs" role="tablist" aria-label="Translation language">
            {translations.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={active?.key === t.key}
                className={`lyrics-tab${active?.key === t.key ? ' active' : ''}`}
                onClick={() => setActiveKey(t.key)}
              >
                {originalLabel} + {t.label}
              </button>
            ))}
          </div>
        )}

        {original && active && aligned ? (
          /* Verse-by-verse: original stanza, translation right below it */
          <div className="lyrics-pairs">
            {originalStanzas.map((stanza, i) => (
              <div key={i} className="lyric-pair">
                <div className="lyric-pair-original">{stanza}</div>
                <div className="lyric-pair-translation">{translationStanzas[i]}</div>
              </div>
            ))}
          </div>
        ) : (
          /* Fallback — verse counts differ, show full texts in sequence */
          <div className="lyrics-sequential">
            {original && (
              <div className="lyrics-seq-block">
                <h3>{originalLabel}</h3>
                <div className="lyrics-text lyrics-text-original">{original}</div>
              </div>
            )}
            {active && (
              <div className="lyrics-seq-block">
                <h3>{active.label}</h3>
                <div className="lyrics-text">{active.text}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
