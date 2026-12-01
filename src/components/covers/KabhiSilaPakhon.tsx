import { fillDown, peakDetail, polygon, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle, TinyHouse } from './shared';

/**
 * Cover — Kabhi Sila Pakhon.
 * Dusk. A new bride stands on the barren, cracked ground of her in-laws' village,
 * an empty kandi on her back, and looks across the valley at the green forests
 * of her mother's home, where the windows are just being lit.
 */

const FAR: Pt[] = [[0, 262], [70, 232], [130, 250], [200, 206], [260, 246], [330, 222], [390, 244], [460, 196], [520, 240], [600, 226]];
const FAR_PEAKS = [1, 3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], i === 3 || i === 7 ? 0.42 : 0.32));
const MID = ridge([[0, 302], [120, 286], [240, 304], [360, 282], [480, 298], [600, 288]], 12, 4, 3);

/* her mother's hill: green, thick with forest */
const MAIKA = ridge([[250, 430], [300, 356], [360, 322], [440, 302], [520, 308], [600, 324]], 12, 3, 5);
const MAIKA_PATH = polygon([...MAIKA, [600, 440], [250, 440]]);
const maikaRng = seeded(77);
const MAIKA_FOREST = Array.from({ length: 70 }, () => {
  const x = 285 + maikaRng() * 315;
  const top = yAt(MAIKA, x);
  if (top > 420) return '';
  const y = top + 16 + maikaRng() * Math.max(4, 430 - top - 18);
  const h = 9 + maikaRng() * 10;
  const w = h * 0.34;
  return `M${(x - w).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + w).toFixed(1)} ${y.toFixed(1)} Z `;
}).join('');
const MAIKA_RIM = `M${MAIKA.filter(([x]) => x >= 300).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`;

/* the barren slope she stands on */
const EDGE = ridge([[0, 430], [80, 428], [160, 436], [240, 446], [300, 462], [380, 488], [460, 520], [540, 548], [600, 566]], 10, 2, 9);
const crackRng = seeded(13);
const CRACKS = Array.from({ length: 18 }, () => {
  const x = 30 + crackRng() * 520;
  const y = yAt(EDGE, x) + 30 + crackRng() * Math.max(10, S - yAt(EDGE, x) - 50);
  let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
  let cx = x;
  let cy = y;
  for (let k = 0; k < 3; k++) {
    cx += 6 + crackRng() * 10;
    cy += (crackRng() - 0.5) * 8;
    d += ` L${cx.toFixed(1)} ${cy.toFixed(1)}`;
  }
  return d;
}).join(' ');
const STUBS = Array.from({ length: 34 }, () => {
  const x = crackRng() * S;
  const y = yAt(EDGE, x) + 10 + crackRng() * Math.max(10, S - yAt(EDGE, x) - 14);
  return `M${x.toFixed(1)} ${y.toFixed(1)} l-2 -6 M${(x + 3).toFixed(1)} ${y.toFixed(1)} l1 -7 M${(x + 6).toFixed(1)} ${y.toFixed(1)} l3 -5`;
}).join(' ');
const STONES = Array.from({ length: 12 }, () => {
  const x = crackRng() * S;
  return { x, y: yAt(EDGE, x) + 18 + crackRng() * Math.max(10, S - yAt(EDGE, x) - 30), rx: 5 + crackRng() * 7 };
});

/* the kandi's weave, narrowing to the bottom */
const KANDI_BANDS = [-128, -116, -104, -92, -80].map((y) => {
  const k = ((y + 140) * 20) / 74;
  return `M${(-30 + k).toFixed(1)} ${y} L${(30 - k).toFixed(1)} ${y}`;
}).join(' ');

export default function KabhiSilaPakhonCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Kabhi Sila Pakhon: at dusk a young bride with an empty basket stands on barren ground, looking across the valley at the green hills of her mother's home"
    >
      <defs>
        <linearGradient id="ks-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5E5B80" />
          <stop offset="0.5" stopColor="#B98A8E" />
          <stop offset="1" stopColor="#EFBF8C" />
        </linearGradient>
        <radialGradient id="ks-glow">
          <stop offset="0" stopColor="#F6C88E" stopOpacity="0.8" />
          <stop offset="1" stopColor="#F6C88E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ks-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D7B6C0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#D7B6C0" stopOpacity="0.7" />
          <stop offset="1" stopColor="#D7B6C0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ks-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#937052" />
          <stop offset="1" stopColor="#57412F" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#ks-sky)" />
      <circle cx="560" cy="300" r="130" fill="url(#ks-glow)" />

      {/* the snows, catching the last pink light */}
      <path d={fillDown(FAR, S)} fill="#8D7E9F" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#73688B" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#F7D8CC" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#DDB3B3" />)}
      <rect x="0" y="230" width={S} height="96" fill="url(#ks-mist)" />
      <path d={fillDown(MID, S)} fill="#6C6383" />
      <path d={trees(MID, 0, S, 8, 5, 10, 4)} fill="#6C6383" />
      <rect x="0" y="292" width={S} height="70" fill="url(#ks-mist)" />

      {/* her mother's hill, green and full of forest */}
      <path d={MAIKA_PATH} fill="#476C48" />
      <path d={trees(MAIKA, 280, S, 6, 8, 16, 6)} fill="#3C5F3E" />
      <path d={MAIKA_FOREST} fill="#3A5C3B" />
      <path d={MAIKA_RIM} fill="none" stroke="#EDB879" strokeWidth="2" opacity="0.7" />
      <TinyHouse x={468} y={yAt(MAIKA, 468) + 10} lit="#F6C66B" />
      <TinyHouse x={492} y={yAt(MAIKA, 492) + 13} lit="#F6C66B" />
      <TinyHouse x={515} y={yAt(MAIKA, 515) + 10} lit="#F6C66B" />
      <path d={`M496 ${yAt(MAIKA, 492) + 6} q-4 -7 1 -13 q5 -6 0 -13`} fill="none" stroke="#F3E2E6" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />

      <rect x="0" y="400" width={S} height="80" fill="url(#ks-mist)" />

      {/* the barren side: dry ground, cracks, stones, a leafless tree */}
      <path d={fillDown(EDGE, S)} fill="url(#ks-ground)" />
      <path d={`M${EDGE.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`} fill="none" stroke="#B8906A" strokeWidth="2" />
      <path d={CRACKS} fill="none" stroke="#45332A" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
      <path d={STUBS} fill="none" stroke="#A9865D" strokeWidth="1.2" strokeLinecap="round" />
      {STONES.map((s, i) => <ellipse key={`st${i}`} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} rx={s.rx.toFixed(1)} ry={(s.rx * 0.55).toFixed(1)} fill="#7A6350" />)}

      <g fill="none" stroke="#3B2C25" strokeLinecap="round">
        <path d="M72 600 C70 540 76 490 70 430" strokeWidth="14" />
        <path d="M70 470 C90 440 118 430 140 404" strokeWidth="6" />
        <path d="M72 440 C56 410 40 396 24 372" strokeWidth="5" />
        <path d="M70 432 C74 396 92 372 98 340" strokeWidth="5" />
        <path d="M98 360 C110 350 124 348 132 332" strokeWidth="3" />
        <path d="M84 380 C70 360 60 352 54 330" strokeWidth="3" />
        <path d="M140 404 C150 398 160 398 170 388" strokeWidth="2" />
        <path d="M24 372 C18 360 14 352 12 340" strokeWidth="2" />
        <path d="M98 340 C100 328 106 322 108 312" strokeWidth="2" />
      </g>

      {/* the bride, an empty kandi on her back, facing her mother's hill */}
      <g transform="translate(222 452) scale(1.15)">
        <path d="M-24 0 L-15 -72 L15 -72 L25 0 Q0 4 -24 0 Z" fill="#9E2B33" />
        <path d="M-24 0 Q0 4 25 0 L24 -7 Q0 -3 -23 -7 Z" fill="#D9A441" />
        <path d="M-15 -72 L-16 -120 Q0 -128 16 -120 L15 -72 Z" fill="#9E2B33" />
        <path d="M-16 -116 Q-24 -96 -24 -74" fill="none" stroke="#9E2B33" strokeWidth="9" strokeLinecap="round" />
        <path d="M16 -116 Q24 -98 23 -78" fill="none" stroke="#9E2B33" strokeWidth="9" strokeLinecap="round" />
        <circle cx="-24" cy="-71" r="4.5" fill="#7A4E35" />
        <circle cx="23" cy="-75" r="4.5" fill="#7A4E35" />
        <g transform="translate(-26 -66) rotate(25)">
          <path d="M0 0 C10 -14 28 -13 32 1 C25 -6 12 -6 4 3 Z" fill="#A7AEB2" />
          <rect x="-12" y="-2" width="13" height="5" rx="2" fill="#6B4A2E" />
        </g>
        <path d="M-30 -140 L30 -140 L10 -66 L-10 -66 Z" fill="#A57E4E" />
        <path d={KANDI_BANDS} fill="none" stroke="#7E5C36" strokeWidth="2" />
        <path d="M-20 -140 L-7 -66 M0 -140 L0 -66 M20 -140 L7 -66" fill="none" stroke="#8A6538" strokeWidth="1.4" />
        <ellipse cx="0" cy="-140" rx="30" ry="5" fill="#7E5C36" />
        <path d="M-13 -148 Q-12 -166 0 -166 Q13 -166 13 -148 L13 -141 L-13 -141 Z" fill="#3E5A3A" />
        <path d="M-27 -139 Q-16 -170 0 -168 Q16 -170 27 -139" fill="none" stroke="#6B4A2E" strokeWidth="3" />
      </g>

      <CoverTitle lines={['Kabhi Sila', 'Pakhon']} color="#FBF3E6" overlineColor="#E9D6E0" />
    </svg>
  );
}
