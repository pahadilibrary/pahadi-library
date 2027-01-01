'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogoMark } from './Navbar';

/** Every page ends at nightfall: the ridges rise and the archive closes under the stars. */
export default function Footer() {
  const [email, setEmail] = useState('');
  /* on the Contribute pages the ask is already the page itself */
  const onContribute = usePathname()?.startsWith('/contribute') ?? false;
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  async function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email');
      return;
    }

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail('');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch {
      setError('Network error. Please try again.');
    }
  }

  return (
    <footer className="hf-night">
      <svg className="hf-night-ridges" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 110 L120 74 L230 100 L360 52 L480 92 L620 40 L760 86 L900 48 L1040 84 L1180 56 L1320 92 L1440 68 L1440 200 L0 200 Z" fill="#5C7186" opacity="0.28" />
        <path d="M0 146 L140 108 L260 138 L400 96 L540 134 L680 100 L820 140 L960 106 L1100 142 L1240 112 L1440 140 L1440 200 L0 200 Z" fill="#26323A" />
        <path d="M0 182 L160 150 L300 176 L460 144 L620 174 L780 150 L940 178 L1100 152 L1260 176 L1440 158 L1440 200 L0 200 Z" fill="#0F141B" />
      </svg>

      <div className="hf-night-sky">
        <span className="hf-star" style={{ left: '8%', top: '18%' }} />
        <span className="hf-star" style={{ left: '21%', top: '52%' }} />
        <span className="hf-star" style={{ left: '34%', top: '12%' }} />
        <span className="hf-star" style={{ left: '57%', top: '40%' }} />
        <span className="hf-star" style={{ left: '71%', top: '10%' }} />
        <span className="hf-star" style={{ left: '84%', top: '46%' }} />
        <span className="hf-star" style={{ left: '93%', top: '22%' }} />
        <svg className="hf-moon" width="40" height="40" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 3 A8 8 0 1 0 21 15 A6.5 6.5 0 0 1 15 3 Z" fill="currentColor" />
        </svg>

        {onContribute ? null : (
          <div className="hf-night-cta">
            <p className="hf-hand">a song your grandmother sang?</p>
            <h2>Know a song from your village?</h2>
            <Link href="/contribute/song" className="hf-btn hf-btn--gold">Share a song</Link>
          </div>
        )}
      </div>

      <div className="hf-night-grid">
        <div className="hf-night-brand">
          <Link href="/" className="hf-logo hf-logo--night">
            <LogoMark />
            <span>Himalaya Folk</span>
          </Link>
          <p>Folk songs of the Himalayas, translated with care.</p>
        </div>

        <nav aria-label="Footer" className="hf-night-links">
          <Link href="/songs">Songs</Link>
          <Link href="/folklore">Folklore</Link>
          <Link href="/folk-songs">Folk Songs</Link>
          <Link href="/field-notes">Field Notes</Link>
          <Link href="/about">About</Link>
          <Link href="/contribute">Contribute</Link>
        </nav>

        <div className="hf-night-letter">
          <p className="hf-night-letter-title">New songs, by email</p>
          {subscribed ? (
            <p className="hf-night-status">Thank you — you&apos;re on the list.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="hf-night-form">
              <label htmlFor="footer-email" className="hf-visually-hidden">Email address</label>
              <input
                id="footer-email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
          {error ? <p className="hf-night-status hf-night-status--error">{error}</p> : null}
        </div>
      </div>

      <div className="hf-night-bottom">
        <span>© {new Date().getFullYear()} Himalaya Folk</span>
        {/* Placeholders until the accounts are ready — not links yet */}
        <span className="hf-night-social">
          <span>Instagram <span className="hf-soon">Soon</span></span>
          <span>YouTube <span className="hf-soon">Soon</span></span>
        </span>
      </div>
    </footer>
  );
}
