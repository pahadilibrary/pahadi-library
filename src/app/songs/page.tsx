'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import RangeMap from '@/components/RangeMap';
import SongCard from '@/components/SongCard';
import { REGIONS, countByRegion, regionOf, type RegionKey } from '@/lib/regions';

interface SongMeta {
  slug: string;
  title: string;
  titleDevanagari?: string;
  artist?: string | null;
  language?: string | null;
  region?: string | null;
  district?: string | null;
  image?: string | null;
}

const REGION_KEYS = REGIONS.map((r) => r.key);

export default function SongsPage() {
  const [songs, setSongs] = useState<SongMeta[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState<RegionKey | null>(null);

  useEffect(() => {
    // A valley picked on the homepage arrives as ?region=…
    const fromUrl = new URLSearchParams(window.location.search).get('region');
    if (fromUrl && (REGION_KEYS as string[]).includes(fromUrl)) setRegion(fromUrl as RegionKey);

    fetch('/api/songs')
      .then((r) => r.json())
      .then((data) => setSongs(data.songs || []))
      .finally(() => setLoaded(true));
  }, []);

  function pickRegion(key: RegionKey | null) {
    setRegion(key);
    const url = key ? `/songs?region=${key}` : '/songs';
    window.history.replaceState(null, '', url);
  }

  const counts = useMemo(() => countByRegion(songs), [songs]);

  const filtered = songs.filter((s) => {
    if (region && regionOf(s) !== region) return false;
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

  const regionName = region ? REGIONS.find((r) => r.key === region)?.name : null;

  return (
    <>
      <section className="hf-page-head">
        <div className="hf-wrap">
          <span className="hf-label">The archive</span>
          <h1 className="hf-h1">Songs</h1>
          <p className="hf-lede">
            Folk songs of the Western Himalaya, with the lyrics in their own language and translations in
            English and Hindi.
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
          <RangeMap counts={counts} selected={region} onSelect={pickRegion} />
        </div>
      </section>

      <div className="hf-roof" aria-hidden="true" />
      <section className="hf-wool">
        <div className="hf-wrap">
          <div className="hf-filter-row">
            <p>
              {loaded ? `${filtered.length} song${filtered.length === 1 ? '' : 's'}` : 'Loading songs…'}
              {regionName ? ` from ${regionName}` : ''}
              {search ? ` matching “${search}”` : ''}
            </p>
            {(region || search) && (
              <button type="button" className="hf-clear" onClick={() => { pickRegion(null); setSearch(''); }}>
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
              {region && !search ? (
                <>
                  <span className="hf-hand">no songs from {regionName} yet</span>
                  Know one from your village? <Link href="/contribute">Share it with us</Link>.
                </>
              ) : (
                <>No songs match your search.</>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
