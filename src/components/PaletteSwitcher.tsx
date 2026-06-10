'use client';

import { useEffect, useState } from 'react';

const PALETTES = [
  { key: 'a', name: 'Buransh & Deodar' },
  { key: 'b', name: 'Dusk Ridge' },
  { key: 'c', name: 'High Meadow' },
];

/** Dev-only — lets you flip between candidate palettes on localhost */
export default function PaletteSwitcher() {
  const [palette, setPalette] = useState('a');

  useEffect(() => {
    const el = document.documentElement;
    el.classList.remove('palette-b', 'palette-c');
    if (palette !== 'a') el.classList.add(`palette-${palette}`);
  }, [palette]);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 20,
        right: 20,
        zIndex: 9999,
        background: 'rgba(30, 22, 12, 0.92)',
        borderRadius: 10,
        padding: '10px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        fontFamily: 'var(--font-ui)',
      }}
    >
      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
        Palette preview
      </span>
      {PALETTES.map((p) => (
        <button
          key={p.key}
          onClick={() => setPalette(p.key)}
          style={{
            background: palette === p.key ? 'rgba(255,255,255,0.16)' : 'transparent',
            border: '1px solid rgba(255,255,255,0.18)',
            borderRadius: 6,
            color: '#fff',
            fontSize: 12,
            padding: '6px 12px',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          {p.key.toUpperCase()} — {p.name}
        </button>
      ))}
    </div>
  );
}
