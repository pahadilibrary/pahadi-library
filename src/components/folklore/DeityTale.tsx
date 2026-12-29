import type { CSSProperties } from 'react';
import type { Deity, TaleMood } from '@/lib/folklore';
import { TALE_ART } from '@/components/folklore';
import { LurkingEyes } from './TaleEyes';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/** The page colour of each light the story is told in (kept in step with the CSS) */
const MOOD_BG: Record<TaleMood, string> = {
  day: '#F1F2EE',
  night: '#111624',
  lamp: '#1B130D',
  deep: '#06080D',
  dawn: '#EEDDD0',
};

/* where the loose eyes sit in a dark chapter's margins */
const LURK_SPOTS = [
  { left: '3%', top: '16%', width: 64, delay: 0.8 },
  { left: '90%', top: '58%', width: 48, delay: 3.4 },
  { left: '44%', top: '93%', width: 40, delay: 5.1 },
];

/**
 * A deity's story, retold in pictures: short chapters set like a magazine,
 * the words on one side and the picture on the other, swapping sides from
 * chapter to chapter. The page takes the light of each chapter, so it darkens
 * as the story does and brightens again at the end. A wide chapter breaks the
 * pattern, its picture running across the page between its paragraphs.
 */
export default function DeityTale({ deity, readHref }: { deity: Deity; readHref: string }) {
  const tale = deity.tale;
  const art = TALE_ART[deity.slug];
  if (!tale || !art) return null;
  const langs = [...new Set(deity.stories.flatMap((s) => s.versions.map((v) => v.language)))];
  let sideCount = 0;

  return (
    <section className="tale" aria-labelledby="tale-title">
      <header className="hf-wrap tale-open">
        <span className="hf-label">The story, in pictures</span>
        <h2 id="tale-title" className="tale-title">{tale.title}</h2>
        <p className="tale-dek">{tale.dek}</p>
      </header>

      {tale.chapters.map((c, i) => {
        const Art = art[c.art];
        const from = i === 0 ? MOOD_BG.day : MOOD_BG[tale.chapters[i - 1].mood];
        const flip = !c.wide && sideCount++ % 2 === 1;
        const style = { '--tale-from': from } as CSSProperties;
        const prose = (paras: string[], first: boolean) =>
          paras.map((p, j) => <p key={j} className={first && j === 0 && i === 0 ? 'has-dropcap' : undefined}>{p}</p>);
        const head = (
          <>
            <span className="tale-no">Chapter {ROMAN[i] ?? i + 1}</span>
            <h3 className="tale-h">{c.title}</h3>
            {c.quote ? <blockquote className="tale-quote"><p>{c.quote}</p></blockquote> : null}
          </>
        );
        const figure = Art ? (
          <figure className="tale-art">
            <Art className="tale-art-svg" />
            {c.caption ? <figcaption>{c.caption}</figcaption> : null}
          </figure>
        ) : null;

        return (
          <div
            key={c.id}
            id={c.id}
            className={`tale-ch is-${c.mood}${flip ? ' is-flip' : ''}${c.wide ? ' is-wide' : ''}`}
            style={style}
          >
            {c.lurk
              ? LURK_SPOTS.map((s, k) => (
                  <span key={k} className="tale-lurk" style={{ left: s.left, top: s.top, width: s.width }} aria-hidden="true">
                    <LurkingEyes delay={s.delay} />
                  </span>
                ))
              : null}
            {c.wide ? (
              <div className="tale-wide">
                <div className="hf-wrap tale-text">
                  {head}
                  {prose(c.paragraphs, true)}
                </div>
                {figure}
                {c.after?.length ? <div className="hf-wrap tale-text tale-after">{prose(c.after, false)}</div> : null}
              </div>
            ) : (
              <div className="hf-wrap tale-grid">
                <div className="tale-text">
                  {head}
                  {prose(c.paragraphs, true)}
                </div>
                {figure}
              </div>
            )}
          </div>
        );
      })}

      <footer className="hf-wrap tale-end">
        <p>
          That is the story as it was shared with us{langs.length ? <>, in {langs.join(' and ')}</> : null}.{' '}
          <a href={readHref}>Read it in their own words ↓</a>
        </p>
      </footer>
    </section>
  );
}
