import { fillDown, peakDetail, ridge, seeded, trees, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Sach mana na mana.
 * A hill fair seen from its edge: a crowd drawn all in the same faded slate,
 * and in the middle of it one woman in full colour (teal woollen dress, rust
 * shawl, a yellow fyunli in her hair), lit as if the light were her own.
 * "One among millions, yet the only one." On a rock in front sits the singer,
 * notebook open on his knee, pen lifted: one page written, the other still
 * blank, because the words ran out.
 */

const FAR: Pt[] = [[0, 236], [60, 222], [130, 234], [200, 210], [270, 228], [340, 196], [400, 222], [470, 170], [530, 204], [600, 188]];
const FAR_PEAKS = [3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.4));
const MID = ridge([[0, 278], [120, 262], [240, 280], [360, 258], [480, 270], [600, 252]], 12, 4, 301);
const GROUND = ridge([[0, 330], [150, 322], [300, 328], [450, 316], [600, 322]], 14, 3, 303);

const rng = seeded(311);

/* bunting strung across the fair */
const FLAG_COLOURS = ['#D9B8A8', '#D8C99A', '#AFC0C9', '#C9B7CF', '#BFCBA8'];
const BUNTING = Array.from({ length: 27 }, (_, i) => {
  const t = (i + 0.5) / 27;
  const x = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 300 + t * t * 600;
  const y = (1 - t) * (1 - t) * 288 + 2 * (1 - t) * t * 330 + t * t * 282;
  return { x, y, fill: FLAG_COLOURS[i % FLAG_COLOURS.length] };
});

/* ---- the crowd: everyone in the same faded slate ---- */

const HAZE = '#DCDCD2';
const BODY = ['#7F8B99', '#8E99A6', '#76808E', '#99A2AD', '#868E9A', '#A0A6AE'];
const SCARF = ['#B0B6BE', '#A7AFB9', '#BDC1C6'];

function mix(a: string, b: string, t: number): string {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  const c = [0, 1, 2].map((i) => Math.round(p(a, i) * (1 - t) + p(b, i) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

type Person = {
  x: number;
  y: number;
  h: number;
  woman: boolean;
  covered: boolean;
  body: string;
  legs: string;
  head: string;
  cloth: string;
};

const ROWS: { y: number; s: number; n: number; haze: number; avoid: [number, number][] }[] = [
  { y: 356, s: 0.45, n: 24, haze: 0.55, avoid: [] },
  { y: 384, s: 0.55, n: 20, haze: 0.42, avoid: [] },
  { y: 416, s: 0.67, n: 16, haze: 0.3, avoid: [] },
  { y: 454, s: 0.82, n: 12, haze: 0.18, avoid: [] },
  { y: 500, s: 1.0, n: 9, haze: 0.08, avoid: [[322, 422]] },
  { y: 566, s: 1.2, n: 6, haze: 0, avoid: [[0, 236], [306, 438]] },
];

const CROWD: Person[][] = ROWS.map((row) => {
  const people: Person[] = [];
  for (let i = 0; i < row.n; i++) {
    const x = 10 + (i + 0.1 + rng() * 0.8) * (580 / row.n);
    const child = rng() < 0.15;
    const woman = rng() < 0.5;
    const covered = rng() < (woman ? 0.55 : 0.6);
    const k = Math.floor(rng() * BODY.length);
    const y = row.y + (rng() - 0.5) * 6;
    if (row.avoid.some(([a, b]) => x > a && x < b)) continue;
    people.push({
      x,
      y,
      h: 110 * row.s * (child ? 0.62 : 0.94 + rng() * 0.12),
      woman,
      covered,
      body: mix(BODY[k], HAZE, row.haze),
      legs: mix('#5E6672', HAZE, row.haze),
      head: mix('#7C7570', HAZE, row.haze),
      cloth: mix(woman ? mix(BODY[k], SCARF[k % SCARF.length], 0.45) : '#4E525A', HAZE, row.haze),
    });
  }
  return people;
});

function Figure({ p }: { p: Person }) {
  const f = (n: number) => (n * p.h).toFixed(1);
  if (p.woman) {
    return (
      <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
        <path d={`M${f(-0.16)} 0 L${f(-0.09)} ${f(-0.47)} L${f(0.09)} ${f(-0.47)} L${f(0.16)} 0 Q0 ${f(0.02)} ${f(-0.16)} 0 Z`} fill={p.body} />
        <path d={`M${f(-0.095)} ${f(-0.45)} L${f(-0.09)} ${f(-0.74)} Q0 ${f(-0.79)} ${f(0.09)} ${f(-0.74)} L${f(0.095)} ${f(-0.45)} Z`} fill={p.body} />
        {p.covered ? (
          <>
            <path d={`M${f(-0.082)} ${f(-0.83)} Q${f(-0.085)} ${f(-0.935)} 0 ${f(-0.94)} Q${f(0.085)} ${f(-0.935)} ${f(0.082)} ${f(-0.83)} L${f(0.1)} ${f(-0.7)} L${f(-0.1)} ${f(-0.7)} Z`} fill={p.cloth} />
            <circle cx="0" cy={f(-0.835)} r={f(0.052)} fill={p.head} />
          </>
        ) : (
          <circle cx="0" cy={f(-0.84)} r={f(0.07)} fill={p.head} />
        )}
      </g>
    );
  }
  return (
    <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
      <path d={`M${f(-0.075)} 0 L${f(-0.07)} ${f(-0.42)} L${f(0.07)} ${f(-0.42)} L${f(0.075)} 0 Z`} fill={p.legs} />
      <path d={`M${f(-0.11)} ${f(-0.36)} L${f(-0.1)} ${f(-0.75)} Q0 ${f(-0.8)} ${f(0.1)} ${f(-0.75)} L${f(0.11)} ${f(-0.36)} Z`} fill={p.body} />
      <circle cx="0" cy={f(-0.86)} r={f(0.075)} fill={p.head} />
      {p.covered ? (
        <path d={`M${f(-0.074)} ${f(-0.88)} L${f(-0.07)} ${f(-0.945)} Q0 ${f(-0.96)} ${f(0.07)} ${f(-0.945)} L${f(0.074)} ${f(-0.88)} Z`} fill={p.cloth} />
      ) : null}
    </g>
  );
}

/* her: wheatish skin, teal woollen dress, rust shawl, plait, a yellow fyunli in her hair */
const HER_SKIN = '#C99266';
const TEAL = '#1F6B66';
const TEAL_DARK = '#17504D';
const RUST = '#B4532A';
const RUST_DARK = '#8E3F20';
const HAIR = '#231D1A';
const FYUNLI = '#F2C230';

/* him: brown skin, brown-grey wool coat, dark cap */
const HIS_SKIN = '#8A5A3A';
const COAT = '#5A5048';

export default function SachManaNaManaCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Sach mana na mana: at a crowded hill fair drawn all in faded grey, one woman in a teal dress and rust shawl stands out in full colour; in front, the singer sits on a rock with his notebook open and his pen lifted over a blank page"
    >
      <defs>
        <linearGradient id="sm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C6D6DD" />
          <stop offset="0.55" stopColor="#ECE6D4" />
          <stop offset="1" stopColor="#F1DDBA" />
        </linearGradient>
        <radialGradient id="sm-sun">
          <stop offset="0" stopColor="#FFF4D8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF4D8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sm-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF0EA" stopOpacity="0" />
          <stop offset="0.5" stopColor="#EEF0EA" stopOpacity="0.7" />
          <stop offset="1" stopColor="#EEF0EA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sm-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C2C08E" />
          <stop offset="1" stopColor="#A6A975" />
        </linearGradient>
        <radialGradient id="sm-her-light">
          <stop offset="0" stopColor="#FFF6DE" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#FFF6DE" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFF6DE" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={S} height={S} fill="url(#sm-sky)" />
      <circle cx="528" cy="96" r="72" fill="url(#sm-sun)" />
      <circle cx="528" cy="96" r="18" fill="#FFF4D8" />

      {/* the snows */}
      <path d={fillDown(FAR, S)} fill="#B4C1CC" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#9AAAB8" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FFFFFF" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#DCE4EB" />)}
      <rect x="0" y="214" width={S} height="70" fill="url(#sm-mist)" />
      <path d={fillDown(MID, S)} fill="#93A79C" />
      <path d={trees(MID, 0, S, 8, 5, 11, 307)} fill="#93A79C" />
      <rect x="0" y="262" width={S} height="56" fill="url(#sm-mist)" />

      {/* the fair ground, a small shrine and its flag at the back */}
      <path d={fillDown(GROUND, S)} fill="url(#sm-ground)" />
      <g transform="translate(520 326)">
        <rect x="-13" y="-16" width="26" height="16" fill="#E9E2D2" />
        <path d="M-16 -15 L0 -31 L16 -15 Z" fill="#6A7378" />
        <rect x="-3.5" y="-10" width="7" height="10" fill="#4A4440" />
      </g>
      <line x1="548" y1="326" x2="548" y2="244" stroke="#7B6A55" strokeWidth="2" />
      <path d="M548 246 L576 254 L548 262 Z" fill="#F4EFE4" stroke="#C0504A" strokeWidth="2" strokeLinejoin="round" />

      <path d="M0 288 Q300 330 600 282" fill="none" stroke="#8D8576" strokeWidth="1" opacity="0.7" />
      {BUNTING.map((b, i) => (
        <path key={`bn${i}`} d={`M${(b.x - 5).toFixed(1)} ${b.y.toFixed(1)} L${(b.x + 5).toFixed(1)} ${b.y.toFixed(1)} L${b.x.toFixed(1)} ${(b.y + 10).toFixed(1)} Z`} fill={b.fill} opacity="0.85" />
      ))}

      {/* the crowd, back rows first */}
      {CROWD.slice(0, 4).map((row, r) => row.map((p, i) => <Figure key={`p${r}-${i}`} p={p} />))}

      {/* the light that seems to be hers */}
      <ellipse cx="372" cy="436" rx="92" ry="128" fill="url(#sm-her-light)" />

      {CROWD[4].map((p, i) => <Figure key={`p4-${i}`} p={p} />)}

      {/* her */}
      <ellipse cx="372" cy="513" rx="24" ry="4.4" fill="#6E7356" opacity="0.35" />
      <g transform="translate(372 512) scale(1.08)">
        <ellipse cx="-6" cy="0" rx="6" ry="2.4" fill="#3A2A22" />
        <ellipse cx="6" cy="0" rx="6" ry="2.4" fill="#3A2A22" />
        <path d="M-19 -1 L-12 -68 L12 -68 L19 -1 Q0 3 -19 -1 Z" fill={TEAL} />
        <path d="M-18 -6 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4" fill="none" stroke="#EFE6CF" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M-12 -66 L-11 -104 Q0 -110 11 -104 L12 -66 Z" fill={TEAL} />
        <path d="M-12 -71 L12 -71 L12 -65 L-12 -65 Z" fill={TEAL_DARK} />
        <path d="M-11 -101 Q-20 -84 -19 -68" fill="none" stroke={TEAL} strokeWidth="6.5" strokeLinecap="round" />
        <path d="M11 -101 Q20 -84 19 -68" fill="none" stroke={TEAL} strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="-19" cy="-65" r="3.4" fill={HER_SKIN} />
        <circle cx="19" cy="-65" r="3.4" fill={HER_SKIN} />
        {/* the shawl over both shoulders, its ends hanging in front */}
        <path d="M-13 -106 Q-17 -84 -15 -54 L-7 -54 Q-8 -80 -5 -103 Z" fill={RUST} />
        <path d="M13 -106 Q17 -84 15 -54 L7 -54 Q8 -80 5 -103 Z" fill={RUST} />
        <path d="M-13 -106 Q0 -112 13 -106 L10 -101 Q0 -105 -10 -101 Z" fill={RUST_DARK} />
        <path d="M-14.5 -54 l0 4 M-12 -54 l0 4 M-9.5 -54 l0 4 M9.5 -54 l0 4 M12 -54 l0 4 M14.5 -54 l0 4" stroke={RUST_DARK} strokeWidth="1" strokeLinecap="round" />
        {/* neck, plait, face */}
        <rect x="-3.5" y="-116" width="7" height="10" fill={HER_SKIN} />
        <path d="M-8 -117 Q-11 -100 -10 -84" fill="none" stroke={HAIR} strokeWidth="4.2" strokeLinecap="round" />
        <path d="M-10 -84 l-1.6 6 M-10 -84 l0 6.4 M-10 -84 l1.6 6" stroke={RUST} strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="0" cy="-124" r="10.5" fill={HER_SKIN} />
        <path d="M-10.5 -124 Q-11 -136 0 -136 Q11 -136 10.5 -124 Q8 -131 0.7 -131 L0 -129 L-0.7 -131 Q-8 -131 -10.5 -124 Z" fill={HAIR} />
        <path d="M-10.5 -125 Q-12 -118 -9.5 -113 L-8.6 -119 Z" fill={HAIR} />
        <path d="M10.5 -125 Q12 -118 9.5 -113 L8.6 -119 Z" fill={HAIR} />
        <path d="M-5.4 -127 q1.8 -1 3.6 0 M1.8 -127 q1.8 -1 3.6 0" fill="none" stroke={HAIR} strokeWidth="0.8" strokeLinecap="round" />
        <ellipse cx="-3.6" cy="-124" rx="1.3" ry="0.95" fill={HAIR} />
        <ellipse cx="3.6" cy="-124" rx="1.3" ry="0.95" fill={HAIR} />
        <path d="M-1.8 -118 q1.8 1 3.6 0" fill="none" stroke="#9A4A3A" strokeWidth="1" strokeLinecap="round" />
        <circle cx="-10.6" cy="-117.2" r="1.8" fill="none" stroke="#D9DCE0" strokeWidth="0.9" />
        <circle cx="10.6" cy="-117.2" r="1.8" fill="none" stroke="#D9DCE0" strokeWidth="0.9" />
        {/* a fyunli in her hair */}
        <g transform="translate(8 -133)">
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={(Math.cos((a * Math.PI) / 180) * 2).toFixed(2)} cy={(Math.sin((a * Math.PI) / 180) * 2).toFixed(2)} r="1.6" fill={FYUNLI} />
          ))}
          <circle cx="0" cy="0" r="1" fill="#C98A18" />
        </g>
      </g>

      {/* the front row */}
      {CROWD[5].map((p, i) => <Figure key={`p5-${i}`} p={p} />)}

      {/* the rock he sits on */}
      <path d="M26 600 Q32 560 80 548 Q130 538 172 548 Q208 560 216 600 Z" fill="#8A867C" />
      <path d="M52 566 Q86 548 132 546 Q158 546 176 554" fill="none" stroke="#A29E93" strokeWidth="5" strokeLinecap="round" />

      {/* him: notebook on his knee, pen lifted, the page still blank */}
      <g transform="translate(112 560) scale(1.75)">
        <path d="M0 0 L22 -1 L23 28" fill="none" stroke="#34333A" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 -3 L27 -6 L31 27" fill="none" stroke="#3E3D44" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="35" cy="29.5" rx="7" ry="2.8" fill="#2E2620" />
        <path d="M-10 3 L-7 -44 Q4 -50 13 -43 L11 3 Z" fill={COAT} />
        <path d="M6 -46 L5 -6" stroke="#4A423B" strokeWidth="1" />
        <rect x="4" y="-53" width="6.5" height="10" fill={HIS_SKIN} />
        <circle cx="8" cy="-61" r="10.5" fill={HIS_SKIN} />
        <path d="M18.3 -62 l2.2 3.4 l-2 0.6 Z" fill={HIS_SKIN} />
        <path d="M-2.5 -63 Q-4 -56 0 -51 L3 -53 Q0 -58 1 -63 Z" fill="#1F1A18" />
        <path d="M-3.5 -65 L-2.5 -74 Q8 -78 19 -74 L19.5 -65 Q8 -68 -3.5 -65 Z" fill="#2D2C33" />
        <path d="M-3.2 -66.5 Q8 -69.5 19.4 -66.5" fill="none" stroke="#5B5966" strokeWidth="1.2" />
        <circle cx="14.5" cy="-62" r="0.95" fill="#1F1A18" />
        <path d="M13.5 -56.5 q3 1.2 5.5 -0.4" fill="none" stroke="#1F1A18" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 -9 L25 -13 L26 -6 L13 -2 Z" fill="#F6F1E4" />
        <path d="M25 -13 L38 -12 L38 -5 L26 -6 Z" fill="#FBF8EF" />
        <path d="M25 -13 L26 -6" stroke="#CFC6B2" strokeWidth="0.6" />
        <path d="M14.5 -8.4 L23.5 -11.2 M15 -6.4 L24 -9.2 M15.5 -4.4 L21 -6" stroke="#8D8778" strokeWidth="0.6" strokeLinecap="round" />
        <path d="M8 -40 L16 -22 L27 -25" fill="none" stroke={COAT} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="28.5" cy="-25.5" r="3.4" fill={HIS_SKIN} />
        <path d="M29 -26 L34.5 -36.5" stroke="#2B2B30" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <CoverTitle lines={['Sach mana', 'na mana']} />
    </svg>
  );
}
