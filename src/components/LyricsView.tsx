'use client';

import { useState } from 'react';

type TranslationKey = 'english' | 'hindi';

interface Props {
  original?: string | null;
  english?: string | null;
  hindi?: string | null;
  /** Language of the original lyrics — set per song in admin (e.g. Garhwali, Kumaoni) */
  originalLabel: string;
}

/**
 * Two panels: Lyrics (original language) and Translation (English / Hindi switch).
 * Desktop shows them side by side; phones show one at a time with a sticky Lyrics | Translation switch.
 */
export default function LyricsView({ original, english, hindi, originalLabel }: Props) {
  const translations = [
    english?.trim() ? { key: 'english' as const, label: 'English', text: english } : null,
    hindi?.trim() ? { key: 'hindi' as const, label: 'Hindi', text: hindi } : null,
  ].filter((t): t is { key: TranslationKey; label: string; text: string } => t !== null);

  const hasOriginal = Boolean(original?.trim());
  const [tab, setTab] = useState<'lyrics' | 'translation'>(hasOriginal ? 'lyrics' : 'translation');
  const [lang, setLang] = useState<TranslationKey | undefined>(translations[0]?.key);
  const active = translations.find((t) => t.key === lang) ?? translations[0];

  if (!hasOriginal && !active) return null;

  const showTabs = hasOriginal && Boolean(active);

  return (
    <section className="lyrics-reader" aria-label="Lyrics and translation">
      {showTabs && (
        <div className="lyrics-tabbar" role="group" aria-label="Show lyrics or translation">
          <button
            type="button"
            className={`lyrics-tab${tab === 'lyrics' ? ' is-active' : ''}`}
            aria-pressed={tab === 'lyrics'}
            onClick={() => setTab('lyrics')}
          >
            Lyrics
          </button>
          <button
            type="button"
            className={`lyrics-tab${tab === 'translation' ? ' is-active' : ''}`}
            aria-pressed={tab === 'translation'}
            onClick={() => setTab('translation')}
          >
            Translation
          </button>
        </div>
      )}

      <div className="lyrics-panels">
        {hasOriginal && (
          <div className={`lyrics-panel${tab === 'lyrics' || !showTabs ? ' is-active' : ''}`}>
            <div className="lyrics-panel-head">
              <span className="lyrics-panel-title">Lyrics</span>
              <span className="lyrics-lang-pill is-static">{originalLabel}</span>
            </div>
            <div className="lyrics-body lyrics-body--devanagari">{original}</div>
          </div>
        )}

        {active && (
          <div className={`lyrics-panel${tab === 'translation' || !showTabs ? ' is-active' : ''}`}>
            <div className="lyrics-panel-head">
              <span className="lyrics-panel-title">Translation</span>
              <div className="lyrics-lang-switch" role="group" aria-label="Translation language">
                {translations.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    className={`lyrics-lang-pill${active.key === t.key ? ' is-active' : ''}`}
                    aria-pressed={active.key === t.key}
                    onClick={() => setLang(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className={`lyrics-body${active.key === 'hindi' ? ' lyrics-body--devanagari' : ''}`}>
              {active.text}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
