import { fillDown, peakDetail, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Rog puraanu kate.
 * Spring, just after a drizzle, a faint rainbow over the valley. Under a buransh
 * tree in full bloom, someone who was ill rests his head in her lap while she
 * strokes his hair. Fyoli flowers have come up all around them.
 */

const FAR: Pt[] = [[0, 248], [80, 220], [150, 240], [230, 204], [300, 240], [380, 214], [450, 238], [520, 200], [600, 232]];
const FAR_PEAKS = [1, 3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.38));
const MID = ridge([[0, 300], [120, 282], [240, 298], [360, 278], [480, 292], [600, 280]], 12, 4, 61);
const NEAR = ridge([[0, 360], [150, 344], [300, 356], [450, 338], [600, 350]], 12, 3, 63);
const EDGE = ridge([[0, 430], [140, 418], [280, 426], [420, 412], [600, 420]], 12, 2, 65);

const rng = seeded(71);

/* drizzle, light and slanted */
const DRIZZLE = Array.from({ length: 70 }, () => {
  const x = rng() * S;
  const y = 120 + rng() * 300;
  const len = 8 + rng() * 10;
  return `M${x.toFixed(1)} ${y.toFixed(1)} l${(-len * 0.3).toFixed(1)} ${len.toFixed(1)}`;
}).join(' ');

/* fyoli: small yellow flowers across the meadow */
const FYOLI = Array.from({ length: 48 }, () => {
  const x = rng() * S;
  return { x, y: yAt(EDGE, x) + 12 + rng() * Math.max(10, S - yAt(EDGE, x) - 16), r: 2.6 + rng() * 1.6 };
});

/* the buransh canopy and its red blooms */
const CANOPY = Array.from({ length: 26 }, () => ({
  x: 500 + (rng() - 0.5) * 200,
  y: 246 + (rng() - 0.5) * 140,
  r: 20 + rng() * 18,
  c: ['#2F4F3A', '#3D6247', '#34573F'][Math.floor(rng() * 3)],
}));
const BLOOMS = Array.from({ length: 60 }, () => {
  const c = CANOPY[Math.floor(rng() * CANOPY.length)];
  const a = rng() * Math.PI * 2;
  const d = c.r * (0.4 + rng() * 0.7);
  return { x: c.x + Math.cos(a) * d, y: c.y + Math.sin(a) * d, r: 4 + rng() * 3.5, c: ['#C2283A', '#D9434F', '#B21F31'][Math.floor(rng() * 3)] };
});
const PETALS = Array.from({ length: 16 }, () => ({ x: 420 + rng() * 170, y: 440 + rng() * 60 }));

export default function RogPuraanuKateCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Rog puraanu kate: after a spring drizzle, a man who was ill rests his head in a woman's lap under a buransh tree in bloom, with yellow fyoli flowers around them"
    >
      <defs>
        <linearGradient id="rp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#AEBFCC" />
          <stop offset="0.55" stopColor="#E1E8E3" />
          <stop offset="1" stopColor="#F3EFDE" />
        </linearGradient>
        <linearGradient id="rp-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF2EC" stopOpacity="0" />
          <stop offset="0.5" stopColor="#EEF2EC" stopOpacity="0.75" />
          <stop offset="1" stopColor="#EEF2EC" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rp-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#97C072" />
          <stop offset="1" stopColor="#5B8746" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#rp-sky)" />

      {/* light breaking through after the rain, and a faint rainbow */}
      <path d="M600 0 L420 0 L600 260 Z M600 0 L520 0 L600 120 Z" fill="#FFFFFF" opacity="0.18" />
      <g fill="none" strokeWidth="5" opacity="0.38">
        <path d="M150 480 A320 320 0 0 1 790 480" stroke="#E7A2A0" />
        <path d="M155 480 A315 315 0 0 1 785 480" stroke="#EBD38C" />
        <path d="M160 480 A310 310 0 0 1 780 480" stroke="#A9D0A2" />
        <path d="M165 480 A305 305 0 0 1 775 480" stroke="#9FC2DC" />
      </g>
      <path d={DRIZZLE} stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />

      {/* fresh ranges */}
      <path d={fillDown(FAR, S)} fill="#AFBCC8" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#97A6B4" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FFFFFF" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#DCE5EC" />)}
      <rect x="0" y="226" width={S} height="90" fill="url(#rp-mist)" />
      <path d={fillDown(MID, S)} fill="#8DB07C" />
      <path d={trees(MID, 0, S, 8, 5, 11, 13)} fill="#7FA36F" />
      <rect x="0" y="290" width={S} height="70" fill="url(#rp-mist)" />
      <path d={fillDown(NEAR, S)} fill="#79A266" />
      <path d={trees(NEAR, 0, S, 14, 9, 18, 15)} fill="#6A935A" />

      {/* the meadow */}
      <path d={fillDown(EDGE, S)} fill="url(#rp-ground)" />
      <path d={`M${EDGE.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`} fill="none" stroke="#B4D58C" strokeWidth="2" />

      {/* the buransh tree */}
      <g fill="none" stroke="#5A4535" strokeLinecap="round">
        <path d="M494 486 C486 436 508 394 496 330" strokeWidth="18" />
        <path d="M498 362 C520 334 546 322 566 302" strokeWidth="8" />
        <path d="M496 342 C474 318 452 306 430 296" strokeWidth="7" />
        <path d="M500 330 C504 300 512 276 508 250" strokeWidth="6" />
      </g>
      {CANOPY.map((c, i) => <circle key={`cn${i}`} cx={c.x.toFixed(1)} cy={c.y.toFixed(1)} r={c.r.toFixed(1)} fill={c.c} />)}
      {BLOOMS.map((b, i) => <circle key={`bl${i}`} cx={b.x.toFixed(1)} cy={b.y.toFixed(1)} r={b.r.toFixed(1)} fill={b.c} />)}
      {PETALS.map((p, i) => <ellipse key={`pt${i}`} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} rx="2.6" ry="1.6" fill="#C2283A" />)}

      {FYOLI.map((f, i) => (
        <g key={`fy${i}`}>
          <circle cx={f.x.toFixed(1)} cy={f.y.toFixed(1)} r={f.r.toFixed(1)} fill="#F2C94C" />
          <circle cx={f.x.toFixed(1)} cy={f.y.toFixed(1)} r={(f.r * 0.38).toFixed(1)} fill="#D98E2B" />
        </g>
      ))}

      {/* the two of them, drawn a little larger so they read at card size */}
      <g transform="translate(392 474) scale(1.32) translate(-392 -474)">
      {/* the woven mat, and him resting on it */}
      <rect x="198" y="462" width="196" height="11" rx="2" fill="#C9A96E" />
      <ellipse cx="208" cy="450" rx="5.5" ry="3.6" fill="#8C6248" />
      <ellipse cx="207" cy="458" rx="5.5" ry="3.6" fill="#8C6248" />
      <path d="M214 462 l0 11 M234 462 l0 11 M254 462 l0 11 M274 462 l0 11 M294 462 l0 11 M314 462 l0 11 M334 462 l0 11 M354 462 l0 11 M374 462 l0 11" stroke="#B38F55" strokeWidth="1.5" />
      <path d="M296 438 L214 446 L212 466 L294 464 Z" fill="#7F95A8" />
      <path d="M226 445 l0 20 M240 443 l0 21 M254 442 l0 22 M268 441 l0 23 M282 439 l0 25" stroke="#9FB2C2" strokeWidth="2" />
      <path d="M350 436 L292 440 L290 462 L350 458 Z" fill="#EDE9E0" />
      <path d="M332 444 Q318 450 304 448" fill="none" stroke="#DCD6CA" strokeWidth="6" strokeLinecap="round" />

      {/* her, sitting, her lap his pillow */}
      <g transform="translate(405 476) scale(1.3)">
        <path d="M24 4 L18 -24 L-10 -26 Q-34 -22 -38 -6 L-36 4 Q-6 8 24 4 Z" fill="#2F6E73" />
        <path d="M-4 -24 L-8 -70 Q2 -78 12 -72 L18 -22 Z" fill="#2F6E73" />
        <path d="M-8 -66 Q2 -78 12 -72 L22 -30 L12 -26 L4 -60 Z" fill="#EADFC8" />
        <rect x="-6" y="-80" width="8" height="8" fill="#7A4E35" />
        <circle cx="-2" cy="-88" r="11" fill="#7A4E35" />
        <path d="M-10 -96 Q0 -104 10 -96 L14 -66 L6 -64 L6 -86 Q2 -94 -8 -92 Z" fill="#C99A3A" />
        <circle cx="-12.5" cy="-86" r="2.8" fill="none" stroke="#E2B252" strokeWidth="1.3" />
      </g>

      {/* his head in her lap */}
      <circle cx="362" cy="443" r="12" fill="#8C6248" />
      <path d="M352 438 Q360 428 372 434 L370 440 Q362 436 354 444 Z" fill="#2A2420" />

      {/* her hand on his head */}
      <g transform="translate(405 476) scale(1.3)">
        <path d="M-4 -64 Q-18 -50 -30 -36" fill="none" stroke="#2F6E73" strokeWidth="8" strokeLinecap="round" />
        <circle cx="-31" cy="-34" r="4.5" fill="#7A4E35" />
      </g>
      </g>

      <CoverTitle lines={['Rog puraanu', 'kate']} />
    </svg>
  );
}
