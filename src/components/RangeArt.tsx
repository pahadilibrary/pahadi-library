/**
 * A wide Himalayan landscape, back to front: snow peaks, a second range,
 * mist, a deodar-forested ridge, and a near hill with terraced fields and
 * a small slate-roofed village. Purely decorative — no labels.
 * Deterministic, so it renders the same on the server and in the browser.
 */

type Pt = [number, number];

const W = 1200;
const H = 300;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** Walk a polyline, adding small random wobble between control points */
function ridge(points: Pt[], step: number, wobble: number, seed: number): Pt[] {
  const r = seeded(seed);
  const out: Pt[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const n = Math.max(1, Math.round((x2 - x1) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      out.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + (k === 0 ? 0 : (r() - 0.5) * wobble)]);
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

function fill(pts: Pt[]): string {
  const line = pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L');
  return `M${pts[0][0]} ${H} L${line} L${pts[pts.length - 1][0]} ${H} Z`;
}

function yAt(pts: Pt[], x: number): number {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    if (x >= x1 && x <= x2) return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1 || 1);
  }
  return pts[pts.length - 1][1];
}

/** Deodar spires along a ridge line */
function trees(line: Pt[], from: number, to: number, gap: number, minH: number, maxH: number, seed: number): string {
  const r = seeded(seed);
  let d = '';
  for (let x = from; x < to; x += gap * (0.6 + r() * 0.8)) {
    const h = minH + r() * (maxH - minH);
    const w = h * 0.32;
    const y = yAt(line, x) + 1.5;
    d += `M${(x - w).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + w).toFixed(1)} ${y.toFixed(1)} Z `;
  }
  return d;
}

/* ---------- Layer 1: the great snow range ---------- */
const FAR: Pt[] = [
  [0, 150], [60, 122], [120, 70], [170, 112], [230, 96], [300, 38], [360, 96], [420, 82],
  [480, 56], [540, 102], [600, 86], [660, 28], [730, 92], [790, 76], [850, 50], [910, 106],
  [980, 72], [1040, 44], [1100, 96], [1160, 80], [1200, 110],
];
const PEAK_IDX = [2, 5, 8, 11, 14, 17];

const snow = PEAK_IDX.map((i) => {
  const A = FAR[i];
  const L = FAR[i - 1];
  const R = FAR[i + 1];
  const f = 0.42;
  const le: Pt = [A[0] + (L[0] - A[0]) * f, A[1] + (L[1] - A[1]) * f];
  const re: Pt = [A[0] + (R[0] - A[0]) * f, A[1] + (R[1] - A[1]) * f];
  const zig = [0.2, 0.4, 0.6, 0.8].map((t, k): Pt => [
    re[0] + (le[0] - re[0]) * t,
    re[1] + (le[1] - re[1]) * t + [7, -1, 9, 2][k],
  ]);
  const cap = [A, re, ...zig, le];
  const mid: Pt = [A[0] + 2, (le[1] + re[1]) / 2 + 6];
  const shade = [A, re, ...zig.slice(0, 2), mid];
  // the shadowed face of the peak: a facet from the apex down its right flank
  const face: Pt[] = [A, R, [A[0] + (R[0] - A[0]) * 0.28, Math.max(L[1], R[1]) + 34]];
  return {
    cap: `M${cap.map((p) => p.join(' ')).join(' L')} Z`,
    shade: `M${shade.map((p) => p.join(' ')).join(' L')} Z`,
    face: `M${face.map((p) => p.join(' ')).join(' L')} Z`,
  };
});

/* ---------- Layer 2: the middle range ---------- */
const MID = ridge(
  [[0, 196], [80, 168], [150, 184], [230, 150], [310, 180], [400, 140], [470, 176], [560, 150],
   [640, 186], [720, 144], [800, 176], [880, 154], [960, 190], [1040, 150], [1120, 176], [1200, 160]],
  14, 5, 11,
);

/* ---------- Layer 3: deodar ridge ---------- */
const FOREST = ridge(
  [[0, 232], [120, 214], [240, 226], [360, 206], [480, 224], [600, 210], [720, 228], [840, 208],
   [960, 222], [1080, 212], [1200, 226]],
  12, 4, 23,
);

/* ---------- Layer 4: the near hill ---------- */
const NEAR = ridge(
  [[0, 272], [150, 258], [300, 268], [450, 254], [600, 266], [760, 250], [900, 240], [1040, 256], [1200, 248]],
  16, 3, 41,
);

const FAR_PATH = fill(FAR);
const MID_PATH = fill(MID);
const FOREST_PATH = fill(FOREST);
const NEAR_PATH = fill(NEAR);
const FOREST_TREES = trees(FOREST, 0, W, 9, 6, 13, 5);
const NEAR_TREES = trees(NEAR, 0, 700, 26, 10, 20, 9) + trees(NEAR, 1060, W, 22, 9, 18, 17);

/* Terraced fields on the near hill, following its slope */
const TERRACES = [0, 1, 2, 3, 4].map((k) => {
  const dy = 8 + k * 7;
  const pts: Pt[] = [];
  for (let x = 770 - k * 6; x <= 1040 + k * 8; x += 15) pts.push([x, yAt(NEAR, x) + dy]);
  return `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L')}`;
});

/* A small village: lime-washed walls, slate roofs, one chimney smoking */
const HOUSES = [880, 905, 932].map((x, i) => {
  const ground = yAt(NEAR, x) + 4 + i;
  return { x, y: ground - 7 };
});

export default function RangeArt({ note = 'West to east. Not to scale.' }: { note?: string }) {
  return (
    <figure className="hf-range">
      <svg
        className="hf-range-art"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        role="img"
        aria-label="An illustration of the Himalayan ranges: snow peaks, mist, forested ridges and a small village above terraced fields"
      >
        <defs>
          <linearGradient id="hf-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D7E0E7" />
            <stop offset="1" stopColor="#EEF1F0" />
          </linearGradient>
          <linearGradient id="hf-mistband" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F1F2EE" stopOpacity="0" />
            <stop offset="0.5" stopColor="#F1F2EE" stopOpacity="0.75" />
            <stop offset="1" stopColor="#F1F2EE" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width={W} height={H} fill="url(#hf-sky)" />

        {/* birds */}
        <path d="M206 58 q5 -5 10 0 q5 -5 10 0 M238 70 q4 -4 8 0 q4 -4 8 0 M960 36 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#4A5157" strokeWidth="1.2" strokeLinecap="round" />

        {/* great range: rock, shadow faces, snow caps */}
        <path d={FAR_PATH} fill="#B9C6D0" />
        {snow.map((s, i) => <path key={`f${i}`} d={s.face} fill="#9FAFBC" opacity="0.55" />)}
        {snow.map((s, i) => <path key={`c${i}`} d={s.cap} fill="#FFFFFF" />)}
        {snow.map((s, i) => <path key={`s${i}`} d={s.shade} fill="#D9E2EA" />)}

        <rect x="0" y="118" width={W} height="70" fill="url(#hf-mistband)" />

        {/* middle range */}
        <path d={MID_PATH} fill="#93A5B3" />

        <rect x="0" y="176" width={W} height="54" fill="url(#hf-mistband)" />

        {/* deodar ridge */}
        <path d={FOREST_PATH} fill="#56695E" />
        <path d={FOREST_TREES} fill="#56695E" />

        {/* near hill, terraces, village */}
        <path d={NEAR_PATH} fill="#33463B" />
        <path d={NEAR_TREES} fill="#33463B" />
        {TERRACES.map((d, i) => (
          <path key={`t${i}`} d={d} fill="none" stroke="#5C7766" strokeWidth="1.1" opacity="0.7" />
        ))}
        {HOUSES.map((h, i) => (
          <g key={`h${i}`}>
            <rect x={h.x - 6} y={h.y} width="12" height="7" fill="#E8E5DD" />
            <path d={`M${h.x - 8} ${h.y + 0.5} L${h.x} ${h.y - 5} L${h.x + 8} ${h.y + 0.5} Z`} fill="#5B6970" />
            <rect x={h.x - 1.5} y={h.y + 3} width="3" height="4" fill="#33463B" />
          </g>
        ))}
        <path
          d={`M${HOUSES[1].x + 4} ${HOUSES[1].y - 5} q-4 -6 1 -11 q5 -5 0 -11`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
      <figcaption className="hf-range-note">{note}</figcaption>
    </figure>
  );
}
