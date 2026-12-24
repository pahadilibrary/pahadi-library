'use client';

import { useEffect, useState } from 'react';

type TranslationKey = 'english' | 'hindi';

interface Props {
  original?: string | null;
  english?: string | null;
  hindi?: string | null;
  /** Language of the original lyrics — set per song in admin (e.g. Garhwali, Kumaoni, Kashmiri) */
  originalLabel: string;
}

const NIGHT_KEY = 'hf-reading';

/**
 * Two panels: Lyrics (original language) and Translation (English / Hindi switch).
 * Desktop shows them side by side; phones show one at a time with a sticky switch.
 * A moon button turns the reader to night, remembered for next time.
 */
export default function LyricsView({ original, english, hindi, originalLabel }: Props) {
  const translations = [
    english?.trim() ? { key: 'english' as const, label: 'English', text: english } : null,
    hindi?.trim() ? { key: 'hindi' as const, label: 'Hindi', text: hindi } : null,
  ].filter((t): t is { key: TranslationKey; label: string; text: string } => t !== null);

  const hasOriginal = Boolean(original?.trim());
  const [tab, setTab] = useState<'lyrics' | 'translation'>(hasOriginal ? 'lyrics' : 'translation');
  const [lang, setLang] = useState<TranslationKey | undefined>(translations[0]?.key);
  const [night, setNight] = useState(false);
  const active = translations.find((t) => t.key === lang) ?? translations[0];

  useEffect(() => {
    try {
      if (window.localStorage.getItem(NIGHT_KEY) === 'night') setNight(true);
    } catch { /* storage unavailable — stay in day mode */ }
  }, []);

  function toggleNight() {
    setNight((n) => {
      try { window.localStorage.setItem(NIGHT_KEY, n ? 'day' : 'night'); } catch { /* ignore */ }
      return !n;
    });
  }

  if (!hasOriginal && !active) return null;

  const showTabs = hasOriginal && Boolean(active);

  return (
    <section className={`lyrics-reader${night ? ' is-night' : ''}`} aria-label="Lyrics and translation">
      <div className="lyrics-toolbar">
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
        <button
          type="button"
          className="lyrics-night-btn"
          aria-pressed={night}
          aria-label={night ? 'Read in daylight' : 'Read at night'}
          title={night ? 'Read in daylight' : 'Read at night'}
          onClick={toggleNight}
        >
          {night ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M15 3 A8 8 0 1 0 21 15 A6.5 6.5 0 0 1 15 3 Z" />
            </svg>
          )}
          <span className="lyrics-night-label" aria-hidden="true">
            <span className={night ? 'is-off' : undefined}>Night</span>
            <span className={night ? undefined : 'is-off'}>Day</span>
          </span>
        </button>
      </div>

      <div className="lyrics-panels">
        {hasOriginal && (
          <div className={`lyrics-panel${tab === 'lyrics' || !showTabs ? ' is-active' : ''}`}>
            <div className="lyrics-panel-head">
              <span className="lyrics-panel-title">Lyrics</span>
              <span className="lyrics-lang-pill is-static">{originalLabel}</span>
            </div>
            <div className="lyrics-body lyrics-body--devanagari" dir="auto">{original}</div>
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
            <div className={`lyrics-body${active.key === 'hindi' ? ' lyrics-body--devanagari' : ''}`} dir="auto">
              {active.text}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
