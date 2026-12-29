import type { Deity } from '@/lib/folklore';
import { TALE_ART } from '@/components/folklore';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/**
 * A deity's story, part by part, set like an exhibition catalogue: each part
 * in the languages it was shared in, with its English, beside a plate hung on
 * a paper wall. The wall swaps sides from part to part, and the title runs
 * across it, turning dark where it meets the paper. A wide part sets its
 * tellings side by side, with the plate across the full width below.
 *
 * The plates are drawn in colour, but shown in ink and paper with only the
 * fire-gold left in them (the eyes, the lamp, the seeds, the binding), by the
 * filter below.
 */
export default function DeityTale({ deity, readHref }: { deity: Deity; readHref: string }) {
  const tale = deity.tale;
  const art = TALE_ART[deity.slug];
  if (!tale || !art) return null;
  const langs = [...new Set(deity.stories.flatMap((s) => s.versions.map((v) => v.language)))];
  const last = ROMAN[tale.chapters.length - 1] ?? String(tale.chapters.length);
  let side = 0;

  return (
    <section className="tale" aria-labelledby="tale-title">
      <svg className="tale-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="tale-ash" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
            {/* everything to ink and paper … */}
            <feColorMatrix in="SourceGraphic" type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0" result="grey" />
            <feComponentTransfer in="grey" result="duo">
              <feFuncR type="table" tableValues="0.03 0.30 0.62 0.93" />
              <feFuncG type="table" tableValues="0.03 0.29 0.60 0.91" />
              <feFuncB type="table" tableValues="0.04 0.29 0.58 0.87" />
            </feComponentTransfer>
            {/* … except where the colour is a warm, bright gold */}
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  6 3 -6 0 -4.6" result="warmth" />
            <feComponentTransfer in="warmth" result="gold">
              <feFuncA type="linear" slope="4" intercept="-1.2" />
            </feComponentTransfer>
            <feComposite in="SourceGraphic" in2="gold" operator="in" result="kept" />
            <feMerge>
              <feMergeNode in="duo" />
              <feMergeNode in="kept" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <header className="tale-open">
        <div className="hf-wrap">
          <span className="tale-label">The story{langs.length ? <>, in {langs.join(' and ')}, with English</> : null}</span>
          <h2 id="tale-title" className="tale-title">{tale.title}</h2>
          <p className="tale-dek">{tale.dek}</p>
        </div>
      </header>

      {tale.chapters.map((c, i) => {
        const Art = art[c.art];
        const n = ROMAN[i] ?? String(i + 1);
        const flip = !c.wide && side++ % 2 === 1;
        return (
          <section
            key={c.id}
            id={c.id}
            className={`tale-ch${flip ? ' is-flip' : ''}${c.wide ? ' is-wide' : ''}`}
            aria-labelledby={`${c.id}-h`}
          >
            <div className="hf-wrap tale-ch-in">
              <header className="tale-head">
                <span className="tale-no">Part {n} of {last}</span>
                <h3 id={`${c.id}-h`} className="tale-h">{c.title}</h3>
                <p className="tale-sub">{c.sub}</p>
              </header>

              <div className="tale-words">
                {c.tellings?.map((t) => (
                  <div key={t.language} className="tale-tell">
                    <span className="tale-rail">{t.language}</span>
                    <p className="tale-dev">{t.text}</p>
                  </div>
                ))}
                <div className={`tale-tell is-en${c.tellings?.length ? '' : ' is-alone'}`}>
                  {c.tellings?.length ? <span className="tale-rail">English</span> : null}
                  <div>
                    {c.english.map((p, j) => <p key={j}>{p}</p>)}
                  </div>
                </div>
                {c.words?.length || c.hindiNote ? (
                  <div className="tale-extra">
                    {c.words?.length ? (
                      <dl className="tale-gloss">
                        {c.words.map((w) => (
                          <div key={w.word}>
                            <dt><span className="tale-gloss-word">{w.word}</span> <i>{w.say}</i></dt>
                            <dd>{w.means}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                    {c.hindiNote ? (
                      <aside className="tale-note">
                        <span className="tale-no">In the Hindi translation</span>
                        <p lang="hi" className="tale-dev">{c.hindiNote.text}</p>
                        <p className="tale-note-en">{c.hindiNote.english}</p>
                      </aside>
                    ) : null}
                  </div>
                ) : null}
              </div>

              {Art ? (
                <figure className="tale-plate">
                  <div className="tale-frame">
                    <Art className="tale-art-svg" />
                  </div>
                  <figcaption>
                    <span className="tale-no">Plate {n}</span>
                    {c.caption}
                  </figcaption>
                </figure>
              ) : null}
            </div>
          </section>
        );
      })}

      <footer className="tale-end">
        <div className="hf-wrap">
          <p>
            That is the story as it was shared with us{langs.length ? <>, in {langs.join(' and ')}</> : null}. Every
            village tells it a little differently.
          </p>
          <a href={readHref}>Read both tellings in full, with Hindi ↓</a>
        </div>
      </footer>
    </section>
  );
}
