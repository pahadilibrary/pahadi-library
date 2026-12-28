'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links: { href: string; label: string; soon?: boolean }[] = [
  { href: '/songs', label: 'Songs' },
  { href: '/folklore', label: 'Folklore' },
  { href: '/folk-songs', label: 'Folk Songs', soon: true },
  { href: '/field-notes', label: 'Field Notes', soon: true },
  { href: '/about', label: 'About' },
  { href: '/contribute', label: 'Contribute' },
];

export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 0.86)} viewBox="0 0 34 29" fill="none" aria-hidden="true">
      <path d="M2 26 L11 12 L16 18 L23 6 L32 26" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20.4 10.6 L23 6 L25.7 10.9" stroke="var(--deodar)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.6 2.2 A3.4 3.4 0 1 0 12.2 6.4 A2.7 2.7 0 0 1 8.6 2.2 Z" fill="var(--buransh)" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  // Close the menu when the page changes; lock scroll while it's open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className="hf-header">
      <div className="hf-header-inner">
        <Link href="/" className="hf-logo" aria-label="Himalaya Folk, home">
          <LogoMark />
          <span>Himalaya Folk</span>
        </Link>

        <nav aria-label="Main" className="hf-nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`hf-nav-link${isActive(l.href) ? ' is-active' : ''}`}>
              {l.label}
              {l.soon ? <span className="hf-soon">Soon</span> : null}
            </Link>
          ))}
        </nav>

        <button type="button" className="hf-menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <line x1="4" y1="9" x2="20" y2="9" />
            <line x1="4" y1="15" x2="20" y2="15" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="hf-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="hf-menu-top">
            <Link href="/" className="hf-logo" onClick={() => setOpen(false)}>
              <LogoMark />
              <span>Himalaya Folk</span>
            </Link>
            <button type="button" className="hf-menu-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Menu" className="hf-menu-links">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
                {l.soon ? <span className="hf-soon">Soon</span> : null}
              </Link>
            ))}
          </nav>
          <p className="hf-menu-note">songs from the hills, written down so they stay</p>
        </div>
      )}
    </header>
  );
}
