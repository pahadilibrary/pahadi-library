'use client';

import { useState } from 'react';
import Link from 'next/link';

const EMPTY = {
  story_text: '',
  story_native: '',
  native_language: '',
  contributor_name: '',
  region: '',
  instagram: '',
  email: '',
};

type Answer = boolean | null;

const LANGUAGES = ['Garhwali', 'Kumaoni', 'Jaunsari', 'Rawalti', 'Parvati', 'Mahasuvi', 'Bangani', 'Jaad', 'Himachali', 'Kinnauri', 'Dogri', 'Kashmiri'];

/** One yes-or-no question, as two pills. Left alone, it stays unanswered. */
function Choice({
  name,
  question,
  hint,
  yes,
  no,
  value,
  onChange,
}: {
  name: string;
  question: string;
  hint?: string;
  yes: string;
  no: string;
  value: Answer;
  onChange: (v: Answer) => void;
}) {
  return (
    <fieldset className="cb-choice">
      <legend className="cb-choice-q">{question}</legend>
      {hint ? <p className="cb-choice-hint">{hint}</p> : null}
      <div className="cb-pills">
        {[
          { v: true, label: yes },
          { v: false, label: no },
        ].map((o) => (
          <label key={String(o.v)} className={`cb-pill${value === o.v ? ' is-on' : ''}`}>
            <input type="radio" name={name} checked={value === o.v} onChange={() => onChange(o.v)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function StoryForm() {
  const [form, setForm] = useState(EMPTY);
  const [tag, setTag] = useState<Answer>(null);
  const [credit, setCredit] = useState<Answer>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const set = (field: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    if (!form.story_text.trim() && !form.story_native.trim()) {
      setError('Write the story in at least one of the two boxes, and it’s ready to send.');
      document.getElementById('cb-story-text')?.focus();
      return;
    }
    setSending(true);
    try {
      const res = await fetch('/api/story-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          tag_on_instagram: tag,
          credit_on_site: credit,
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
        <h2 className="hf-h2">Your story is with us</h2>
        <p>
          We’ll read it soon. If it goes up on the site or on Instagram, it will be the way you chose: with your name and a tag,
          or without.
        </p>
        <div className="cb-thanks-actions">
          <button
            type="button"
            className="hf-btn hf-btn--deodar"
            onClick={() => {
              setForm(EMPTY);
              setTag(null);
              setCredit(null);
              setSent(false);
            }}
          >
            Share another story
          </button>
          <Link href="/folklore" className="hf-btn hf-btn--ghost">Read the folklore</Link>
        </div>
      </div>
    );
  }

  const wantsTagWithoutHandle = tag === true && !form.instagram.trim();

  return (
    <form className="cb-form" onSubmit={submit} noValidate>
      {/* Spam trap: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="cb-trap">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <section className="cb-part" aria-labelledby="cb-part-story">
        <header className="cb-part-head">
          <span className="hf-hand cb-part-no" aria-hidden="true">1</span>
          <div>
            <h2 id="cb-part-story" className="cb-part-title">The story</h2>
            <p className="cb-part-hint">One box is enough. Both is wonderful.</p>
          </div>
        </header>
        <div className="cb-pages">
          <div className="cb-page">
            <label htmlFor="cb-story-text" className="cb-page-label">In Hindi or English</label>
            <p className="cb-page-hint">Whichever comes easier to you.</p>
            <textarea
              id="cb-story-text"
              className="cb-lined"
              rows={12}
              value={form.story_text}
              onChange={set('story_text')}
              placeholder="Long ago, in our village…"
            />
          </div>
          <div className="cb-page">
            <label htmlFor="cb-story-native" className="cb-page-label">In your own language</label>
            <p className="cb-page-hint">As it is spoken at home, in Devanagari or in English letters.</p>
            <textarea
              id="cb-story-native"
              className="cb-lined"
              rows={12}
              value={form.story_native}
              onChange={set('story_native')}
              placeholder="The way your elders tell it…"
            />
            <div className="cb-lang">
              <label htmlFor="cb-lang">Which language is this?</label>
              <input id="cb-lang" list="cb-langs" value={form.native_language} onChange={set('native_language')} placeholder="Garhwali, Kumaoni, Jaunsari…" />
              <datalist id="cb-langs">
                {LANGUAGES.map((l) => <option key={l} value={l} />)}
              </datalist>
            </div>
          </div>
        </div>
      </section>

      <section className="cb-part" aria-labelledby="cb-part-you">
        <header className="cb-part-head">
          <span className="hf-hand cb-part-no" aria-hidden="true">2</span>
          <div>
            <h2 id="cb-part-you" className="cb-part-title">About you</h2>
            <p className="cb-part-hint">Only if you’d like us to know.</p>
          </div>
        </header>
        <div className="cb-fields">
          <div className="cb-field">
            <label htmlFor="cb-name">Your name</label>
            <input id="cb-name" autoComplete="name" value={form.contributor_name} onChange={set('contributor_name')} />
          </div>
          <div className="cb-field">
            <label htmlFor="cb-region">Your region</label>
            <input id="cb-region" value={form.region} onChange={set('region')} placeholder="Village, area or district" />
          </div>
          <div className="cb-field">
            <label htmlFor="cb-insta">Instagram</label>
            <div className="cb-affix">
              <span aria-hidden="true">@</span>
              <input id="cb-insta" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={form.instagram} onChange={set('instagram')} placeholder="username" />
            </div>
          </div>
          <div className="cb-field">
            <label htmlFor="cb-email">Email</label>
            <input id="cb-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
            <span className="cb-field-note">Only to ask you about the story. Never shared.</span>
          </div>
        </div>
      </section>

      <section className="cb-part" aria-labelledby="cb-part-say">
        <header className="cb-part-head">
          <span className="hf-hand cb-part-no" aria-hidden="true">3</span>
          <div>
            <h2 id="cb-part-say" className="cb-part-title">Your say</h2>
            <p className="cb-part-hint">You decide how you’re credited.</p>
          </div>
        </header>
        <div className="cb-choices">
          <Choice
            name="tag"
            question="If we make an Instagram post about this story, would you like to be tagged?"
            yes="Yes, tag me"
            no="No, thank you"
            value={tag}
            onChange={setTag}
          />
          <Choice
            name="credit"
            question="Are you comfortable with us sharing your name and region with the story on the website?"
            yes="Yes, credit me"
            no="No, keep me anonymous"
            value={credit}
            onChange={setCredit}
          />
        </div>
        {wantsTagWithoutHandle ? <p className="cb-nudge">Add your Instagram username above, so we can find you to tag.</p> : null}
      </section>

      <div className="cb-send">
        {error ? <p className="cb-error" role="alert">{error}</p> : null}
        <button type="submit" className="hf-btn hf-btn--deodar cb-send-btn" disabled={sending}>
          {sending ? 'Sending…' : 'Send the story'}
        </button>
        <p className="cb-send-note">Nothing here is required. We read every story before anything goes up.</p>
      </div>
    </form>
  );
}
