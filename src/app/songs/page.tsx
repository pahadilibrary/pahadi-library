'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import RangeArt from '@/components/RangeArt';
import SongCard from '@/components/SongCard';

interface SongMeta {
  slug: string;
  title: string;
  titleDevanagari?: string;
  artist?: string | null;
  language?: string | null;
  region?: string | null;
  district?: string | null;
  image?: string | null;
  audioUrl?: string | null;
}

export default function SongsPage() {
  const [songs, setSongs] = useState<SongMeta[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/songs')
      .then((r) => r.json())
      .then((data) => setSongs(data.songs || []))
      .finally(() => setLoaded(true));
  }, []);

  const filtered = songs.filter((s) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      s.title.toLowerCase().includes(q) ||
      (s.titleDevanagari || '').includes(search) ||
      (s.artist || '').toLowerCase().includes(q) ||
      (s.region || '').toLowerCase().includes(q) ||
      (s.language || '').toLowerCase().includes(q)
    );
  });

  return (
    <>
      <section className="hf-page-head">
        <div className="hf-wrap">
          <span className="hf-label">The archive</span>
          <h1 className="hf-h1">Songs</h1>
          <p className="hf-lede">
            Folk songs of the Himalayas, with the lyrics in their own language and translations in English
            and Hindi.
          </p>
          <label className="hf-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <line x1="16" y1="16" x2="21" y2="21" />
            </svg>
            <span className="hf-visually-hidden">Search songs</span>
            <input
              type="search"
              placeholder="Search by song, singer or language"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
        </div>
      </section>

      <section className="hf-valleys" style={{ paddingTop: 10, paddingBottom: 70 }}>
        <div className="hf-wrap">
          <RangeArt />
        </div>
      </section>

      <div className="hf-roof" aria-hidden="true" />
      <section className="hf-wool">
        <div className="hf-wrap">
          <div className="hf-filter-row">
            <p>
              {loaded ? `${filtered.length} song${filtered.length === 1 ? '' : 's'}` : 'Loading songs…'}
              {search ? ` matching “${search}”` : ''}
            </p>
            {search && (
              <button type="button" className="hf-clear" onClick={() => setSearch('')}>
                Show all songs
              </button>
            )}
          </div>

          <div className="hf-grid">
            {filtered.map((song) => (
              <SongCard key={song.slug} song={song} />
            ))}
          </div>

          {loaded && filtered.length === 0 && (
            <div className="hf-empty">
              No songs match your search. Know one that isn&apos;t here?{' '}
              <Link href="/contribute/song">Share it with us</Link>.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
