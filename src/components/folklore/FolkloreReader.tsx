'use client';

import { useEffect, useState } from 'react';
import type { FolkStory } from '@/lib/folklore';

type Lang = 'english' | 'hindi';
type Pane = 'original' | 'translation';

/** Shared with the song reader, so day or night carries across the site */
const NIGHT_KEY = 'hf-reading';

/** Paragraphs of a text, split on blank lines */
function paras(text: string): string[] {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

/** A temple bell, hung over each language */
function Bell() {
  return (
    <svg className="lore-bell" width="26" height="40" viewBox="0 0 34 52" aria-hidden="true">
      <path d="M17 0 V12" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 2.4" />
      <circle cx="17" cy="14" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M17 16.4 Q8 17.6 7.4 32 L5.6 38 H28.4 L26.6 32 Q26 17.6 17 16.4 Z" fill="currentColor" />
      <path d="M5 38.6 H29" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="17" cy="43" r="2.6" fill="currentColor" />
    </svg>
  );
}

/**
 * A deity's story, read straight through. When the same story came to us in
 * more than one language, each version follows the other, with the story's
 * one English / Hindi translation beside every paragraph. Desktop shows the
 * two side by side; phones show one at a time. Day or night, like the songs.
 */
export default function FolkloreReader({ stories }: { stories: FolkStory[] }) {
  const [lang, setLang] = useState<Lang>('english');
  const [pane, setPane] = useState<Pane>('original');
  const [night, setNight] = useState(false);
  const langLabel = lang === 'english' ? 'English' : 'Hindi';

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once after mount, so server and client render the same first
      if (window.localStorage.getItem(NIGHT_KEY) === 'night') setNight(true);
    } catch { /* storage unavailable: stay in day mode */ }
  }, []);

  function toggleNight() {
    setNight((n) => {
      try { window.localStorage.setItem(NIGHT_KEY, n ? 'day' : 'night'); } catch { /* ignore */ }
      return !n;
    });
  }

  return (
    <div className={`lore-reader is-${pane}${night ? ' is-night' : ''}`}>
      <div className="lore-toolbar">
        <div className="lyrics-tabbar" role="group" aria-label="Show the story or its translation">
          <button type="button" className={`lyrics-tab${pane === 'original' ? ' is-active' : ''}`} aria-pressed={pane === 'original'} onClick={() => setPane('original')}>
            Story
          </button>
          <button type="button" className={`lyrics-tab${pane === 'translation' ? ' is-active' : ''}`} aria-pressed={pane === 'translation'} onClick={() => setPane('translation')}>
            Translation
          </button>
        </div>
        <div className="lore-lang" role="group" aria-label="Translation language">
          <span className="lore-lang-label">Translation</span>
          {(['english', 'hindi'] as const).map((l) => (
            <button key={l} type="button" className={`lyrics-lang-pill${lang === l ? ' is-active' : ''}`} aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l === 'english' ? 'English' : 'Hindi'}
            </button>
          ))}
        </div>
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

      {stories.map((story, si) => {
        const trans = paras(story[lang]);
        return (
          <section key={story.toldIn} className="lore-story" aria-labelledby={`lore-story-${si}`}>
            <header className="lore-story-head">
              <span className="hf-label">The story</span>
              <h2 id={`lore-story-${si}`} className="lore-story-title">As told in {story.toldIn}</h2>
              {story.versions.length > 1 ? (
                <p className="lore-story-note">
                  This is one story, in {story.versions.length === 2 ? 'two' : story.versions.length} languages:{' '}
                  {story.versions.map((v) => v.language).join(' and ')}. Both tell it the same way, so the English and
                  Hindi beside them are the same. The languages of these valleys are mostly spoken rather than written
                  down, so we keep each telling in its own words, one after the other.
                </p>
              ) : null}
            </header>

            {story.versions.map((v, vi) => {
              const orig = paras(v.text);
              const rows = Array.from({ length: Math.max(orig.length, trans.length) }, (_, j) => [orig[j] ?? '', trans[j] ?? ''] as const);
              return (
                <article key={v.language} className="lore-version" aria-labelledby={`lore-version-${si}-${vi}`}>
                  <header className="lore-version-head">
                    <Bell />
                    <h3 id={`lore-version-${si}-${vi}`} className="lore-version-lang">
                      <span className="lore-version-key">Language:</span> {v.language}
                    </h3>
                    {v.sharedBy ? (
                      <p className="lore-version-meta">
                        Shared by {v.sharedBy}
                        {v.from ? <>, {v.from}</> : null}
                      </p>
                    ) : null}
                  </header>
                  <div className="lore-cols-head" aria-hidden="true">
                    <span className="lore-col-orig">{v.language}</span>
                    <span className="lore-col-trans">{langLabel}</span>
                  </div>
                  {rows.map(([o, tr], j) => (
                    <div key={j} className="lore-row">
                      <p className="lore-orig" lang="hi">{o}</p>
                      <p className={`lore-trans${lang === 'hindi' ? ' is-deva' : ''}`} lang={lang === 'hindi' ? 'hi' : 'en'}>{tr}</p>
                    </div>
                  ))}
                </article>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
