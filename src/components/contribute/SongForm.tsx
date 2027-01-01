'use client';

import { useState } from 'react';
import Link from 'next/link';

const EMPTY = {
  contributor_name: '',
  contributor_village: '',
  song_name: '',
  occasion: '',
  lyrics_pahadi: '',
  lyrics_hindi: '',
  lyrics_english: '',
  cultural_context: '',
  youtube_link: '',
  email: '',
};

const OCCASIONS = [
  'Wedding',
  'Harvest / Agricultural',
  'Holi',
  'Ritual / Devotional',
  'Spring / Seasonal',
  'Longing / Separation',
  'Work Song',
  'Other',
];

export default function SongForm() {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const set = (field: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    if (!form.song_name.trim() || !form.contributor_name.trim()) {
      setError('Please add the song’s name and your name, so we can credit you.');
      document.getElementById(!form.song_name.trim() ? 'cb-song' : 'cb-name')?.focus();
      return;
    }
    setSending(true);

    const lyrics: string[] = [];
    if (form.lyrics_pahadi.trim()) lyrics.push(`[PAHADI]\n${form.lyrics_pahadi.trim()}`);
    if (form.lyrics_hindi.trim()) lyrics.push(`[HINDI]\n${form.lyrics_hindi.trim()}`);
    if (form.lyrics_english.trim()) lyrics.push(`[ENGLISH]\n${form.lyrics_english.trim()}`);

    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contributor_name: form.contributor_name,
          contributor_village: form.contributor_village,
          song_name: form.song_name,
          occasion: form.occasion,
          lyrics: lyrics.join('\n\n'),
          cultural_context: form.cultural_context,
          youtube_link: form.youtube_link,
          email: form.email,
          website: String(new FormData(e.currentTarget).get('website') ?? ''),
        }),
      });
      if (res.ok) {
        setSent(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Couldn’t reach us just now. Please check your connection and try again.');
    }
    setSending(false);
  }

  if (sent) {
    return (
      <div className="cb-thanks" role="status">
        <p className="hf-hand cb-thanks-hand">dhanyavaad!</p>
        <h2 className="hf-h2">Your song is with us</h2>
        <p>We’ll read it, check the words, and add it to the archive with your name and village.</p>
        <div className="cb-thanks-actions">
          <button
            type="button"
            className="hf-btn hf-btn--deodar"
            onClick={() => {
              setForm(EMPTY);
              setSent(false);
            }}
          >
            Share another song
          </button>
          <Link href="/songs" className="hf-btn hf-btn--ghost">Browse the songs</Link>
        </div>
      </div>
    );
  }

  return (
    <form className="cb-form" onSubmit={submit} noValidate>
      {/* Spam trap: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="cb-trap">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <section className="cb-part" aria-labelledby="cb-part-song">
        <header className="cb-part-head">
          <span className="hf-hand cb-part-no" aria-hidden="true">1</span>
          <div>
            <h2 id="cb-part-song" className="cb-part-title">The song</h2>
            <p className="cb-part-hint">What it’s called, and when it’s sung.</p>
          </div>
        </header>
        <div className="cb-fields">
          <div className="cb-field">
            <label htmlFor="cb-song">Name of the song <span className="cb-need">needed</span></label>
            <input id="cb-song" value={form.song_name} onChange={set('song_name')} placeholder="As people call it" />
          </div>
          <div className="cb-field">
            <label htmlFor="cb-occasion">When it’s sung</label>
            <select id="cb-occasion" value={form.occasion} onChange={set('occasion')}>
              <option value="">Choose an occasion</option>
              {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div className="cb-field cb-field--wide">
            <label htmlFor="cb-youtube">A recording on YouTube</label>
            <input id="cb-youtube" type="url" value={form.youtube_link} onChange={set('youtube_link')} placeholder="https://youtube.com/…" />
          </div>
        </div>
      </section>

      <section className="cb-part" aria-labelledby="cb-part-lyrics">
        <header className="cb-part-head">
          <span className="hf-hand cb-part-no" aria-hidden="true">2</span>
          <div>
            <h2 id="cb-part-lyrics" className="cb-part-title">The words</h2>
            <p className="cb-part-hint">The lyrics as they are sung. A translation helps, but isn’t needed.</p>
          </div>
        </header>
        <div className="cb-page cb-page--full">
          <label htmlFor="cb-lyrics" className="cb-page-label">In Pahadi</label>
          <p className="cb-page-hint">Garhwali, Kumaoni, Jaunsari, or however it is sung.</p>
          <textarea id="cb-lyrics" className="cb-lined" rows={10} value={form.lyrics_pahadi} onChange={set('lyrics_pahadi')} placeholder="The first line, as it is sung…" />
        </div>
        <div className="cb-pages">
          <div className="cb-page">
            <label htmlFor="cb-hindi" className="cb-page-label">In Hindi</label>
            <textarea id="cb-hindi" className="cb-lined" rows={7} value={form.lyrics_hindi} onChange={set('lyrics_hindi')} />
          </div>
          <div className="cb-page">
            <label htmlFor="cb-english" className="cb-page-label">In English</label>
            <textarea id="cb-english" className="cb-lined" rows={7} value={form.lyrics_english} onChange={set('lyrics_english')} />
          </div>
        </div>
        <div className="cb-page cb-page--full">
          <label htmlFor="cb-context" className="cb-page-label">Around the song</label>
          <p className="cb-page-hint">When is it sung, and by whom? Is there a story behind it? If you’re correcting a song already here, say what and why.</p>
          <textarea id="cb-context" className="cb-lined" rows={5} value={form.cultural_context} onChange={set('cultural_context')} />
        </div>
      </section>

      <section className="cb-part" aria-labelledby="cb-part-you">
        <header className="cb-part-head">
          <span className="hf-hand cb-part-no" aria-hidden="true">3</span>
          <div>
            <h2 id="cb-part-you" className="cb-part-title">About you</h2>
            <p className="cb-part-hint">Songs on the site are credited with your name and village.</p>
          </div>
        </header>
        <div className="cb-fields">
          <div className="cb-field">
            <label htmlFor="cb-name">Your name <span className="cb-need">needed</span></label>
            <input id="cb-name" autoComplete="name" value={form.contributor_name} onChange={set('contributor_name')} />
          </div>
          <div className="cb-field">
            <label htmlFor="cb-village">Village or town</label>
            <input id="cb-village" value={form.contributor_village} onChange={set('contributor_village')} placeholder="Where are you from?" />
          </div>
          <div className="cb-field cb-field--wide">
            <label htmlFor="cb-email">Email</label>
            <input id="cb-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
            <span className="cb-field-note">Only to ask you about the song. Never shared.</span>
          </div>
        </div>
      </section>

      <div className="cb-send">
        {error ? <p className="cb-error" role="alert">{error}</p> : null}
        <button type="submit" className="hf-btn hf-btn--deodar cb-send-btn" disabled={sending}>
          {sending ? 'Sending…' : 'Send the song'}
        </button>
        <p className="cb-send-note">Only the song’s name and yours are needed. We read every song before it goes up.</p>
      </div>
    </form>
  );
}
