'use client';

import Link from 'next/link';
import { REGIONS, type RegionKey } from '@/lib/regions';

interface Props {
  counts: Record<RegionKey, number>;
  /** Filter mode (songs page): pins are buttons that select a valley */
  selected?: RegionKey | null;
  onSelect?: (key: RegionKey | null) => void;
}

/* Pins sit on the near ridge at the centre of each quarter (x = 150, 450, 750, 1050). */
const PIN_Y: Record<RegionKey, number> = { kashmir: 70, himachal: 58, garhwal: 50, kumaon: 62 };
const PIN_X: Record<RegionKey, number> = { kashmir: 150, himachal: 450, garhwal: 750, kumaon: 1050 };

/**
 * A stylised map of the Western Himalaya, Kashmir to Kumaon — not to scale.
 * Links to the songs page on the homepage; filters in place on the songs page.
 */
export default function RangeMap({ counts, selected = null, onSelect }: Props) {
  const filterMode = typeof onSelect === 'function';

  return (
    <div className="hf-range">
      <svg className="hf-range-art" viewBox="0 0 1200 170" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="hf-range-far"
          d="M0 92 L80 60 L140 74 L220 38 L300 66 L380 46 L460 26 L540 58 L620 40 L700 64 L780 22 L860 52 L940 38 L1020 60 L1080 30 L1140 56 L1200 44 L1200 170 L0 170 Z"
        />
        <path
          className="hf-range-snow"
          d="M200 46 L220 38 L240 48 M440 34 L460 26 L482 36 M760 30 L780 22 L802 32 M1060 38 L1080 30 L1100 40"
        />
        <path
          className="hf-range-near"
          d="M0 120 L60 96 L110 104 L150 70 L200 92 L260 80 L320 108 L380 90 L450 58 L510 86 L570 74 L630 100 L690 82 L750 50 L810 78 L870 70 L930 98 L990 84 L1050 62 L1110 90 L1160 84 L1200 100 L1200 170 L0 170 Z"
        />
        {REGIONS.map((r) => {
          const active = selected === r.key;
          return (
            <g key={r.key} className={`hf-range-pin${active ? ' is-active' : ''}${counts[r.key] ? '' : ' is-empty'}`}>
              <line x1={PIN_X[r.key]} y1={PIN_Y[r.key]} x2={PIN_X[r.key]} y2={170} />
              <circle cx={PIN_X[r.key]} cy={PIN_Y[r.key]} r={active ? 8 : 6} />
            </g>
          );
        })}
      </svg>

      <div className="hf-range-regions">
        {REGIONS.map((r) => {
          const n = counts[r.key];
          const countText = n ? `${n} song${n === 1 ? '' : 's'}` : 'Songs coming';
          const inner = (
            <>
              <span className="hf-range-name">{r.name}</span>
              <span className="hf-range-langs">{r.languages}</span>
              <span className={`hf-range-count${n ? '' : ' is-empty'}`}>{countText}</span>
            </>
          );
          if (filterMode) {
            const active = selected === r.key;
            return (
              <button
                key={r.key}
                type="button"
                className={`hf-range-region${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onSelect?.(active ? null : r.key)}
              >
                {inner}
              </button>
            );
          }
          return (
            <Link key={r.key} href={`/songs?region=${r.key}`} className="hf-range-region">
              {inner}
            </Link>
          );
        })}
      </div>
      <p className="hf-range-note">West to east, Kashmir to Kumaon. Not to scale.</p>
    </div>
  );
}
