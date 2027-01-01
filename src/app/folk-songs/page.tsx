import Link from 'next/link';
import { getFolkSongs } from '@/lib/songs-db';
import { languageOf } from '@/lib/regions';
import { songHref } from '@/lib/folk';
import { creditsFor } from '@/lib/song-credits';
import { issueNo, storyFor } from '@/lib/folk-stories';
import { hasListen } from '@/lib/media';
import SongCover from '@/components/SongCover';

export const dynamic = 'force-dynamic';

/**
 * Folk Songs: each song laid out as a record on the shelf, its cover beside
 * the singer, what the song is about, who translated it, and the way in.
 */
export default async function FolkSongsPage() {
  const songs = await getFolkSongs();

  return (
    <>
      <section className="hf-page-head">
        <div className="hf-wrap">
          <span className="hf-label">Sung in the villages</span>
          <h1 className="hf-h1">Folk Songs</h1>
          <p className="hf-lede">
            The older songs of the hills, sung in courtyards and high pastures, at fairs and around the
            hearth, and passed on by singing them. Each one is written down in its own language, with
            English and Hindi beside it, and the story it carries.
          </p>
        </div>
      </section>

      <div className="hf-roof" aria-hidden="true" />
      <section className="hf-wool folk-shelf">
        <div className="hf-wrap">
          {songs.length > 0 ? (
            <ol className="folk-list">
              {songs.map((song, i) => {
                const href = songHref(song.slug);
                const title = song.title.trim();
                const story = storyFor(song.slug);
                // The first folk song added is No. 01, so the newest carries the highest
                const no = issueNo(story?.number ?? songs.length - i);
                const translator = creditsFor(song.slug).find((c) => /translat/i.test(c.label));
                return (
                  <li key={song.slug} className="folk-rec">
                    <div className="folk-rec-cover">
                      <Link href={href} className="hf-card-mat" tabIndex={-1} aria-hidden="true">
                        <SongCover slug={song.slug} title={title} className="hf-card-art" />
                      </Link>
                      {song.district?.trim() ? <p className="hf-hand folk-rec-from">from {song.district.trim()}</p> : null}
                    </div>
                    <div className="folk-rec-body">
                      <span className="hf-card-no">{no} · {languageOf(song)}</span>
                      <h2 className="folk-rec-title">
                        <Link href={href}>{title}</Link>
                      </h2>
                      {song.artist?.trim() ? <p className="folk-rec-singer">sung by {song.artist.trim()}</p> : null}
                      {song.excerpt?.trim() ? <p className="folk-rec-excerpt">{song.excerpt.trim()}</p> : null}
                      {story ? (
                        <p className="folk-rec-credit">
                          {story.from.did} by Team{' '}
                          <a href={story.from.team.url} target="_blank" rel="noopener noreferrer">{story.from.team.name}</a>
                          {translator ? <>, with the English translation by {translator.name}</> : null}.
                        </p>
                      ) : (
                        creditsFor(song.slug).map((c) => (
                          <p key={c.label} className="folk-rec-credit">
                            {c.label} {c.name}
                            {c.team && c.name !== `Team ${c.team.name}` ? (
                              <>
                                , Team{' '}
                                <a href={c.team.url} target="_blank" rel="noopener noreferrer">{c.team.name}</a>
                              </>
                            ) : null}
                          </p>
                        ))
                      )}
                      <div className="folk-rec-actions">
                        <Link href={href} className="hf-btn hf-btn--deodar">{story ? 'Read the story' : 'Read the song'}</Link>
                        {hasListen(song.audio_url) ? (
                          <Link href={`${href}?listen=1`} className="hf-btn hf-btn--ghost">
                            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.2 L10.5 6 L2.5 10.8 Z" fill="currentColor" /></svg>
                            Listen
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          ) : (
            <div className="hf-empty">The first folk songs are being written down.</div>
          )}

          <div className="lore-invite folk-invite">
            <p className="hf-hand">an old song your grandmother sang?</p>
            <h2 className="hf-h2">Know a folk song from your village?</h2>
            <Link href="/contribute/song" className="hf-btn hf-btn--deodar">Share a song</Link>
          </div>
        </div>
      </section>
    </>
  );
}
