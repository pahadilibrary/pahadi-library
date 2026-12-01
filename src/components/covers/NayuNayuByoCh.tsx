import { fillDown, peakDetail, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Nayu nayu byo ch.
 * A hot summer afternoon on an uphill footpath. The new husband strides ahead;
 * the new bride stops below by a big shade tree and its stone chautara,
 * sandals in one hand, pointing at the shade. Far below, a jeep on the motor road.
 */

const FAR: Pt[] = [[0, 246], [80, 214], [150, 236], [230, 198], [300, 238], [380, 210], [450, 236], [520, 196], [600, 230]];
const FAR_PEAKS = [1, 3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.24));
const MID = ridge([[0, 290], [120, 270], [240, 288], [360, 266], [480, 284], [600, 270]], 12, 4, 31);
const NEAR2 = ridge([[0, 352], [160, 332], [320, 346], [460, 326], [600, 338]], 12, 3, 33);

/* the sunny slope, rising to the right */
const EDGE = ridge([[0, 470], [120, 452], [240, 432], [360, 410], [480, 392], [600, 380]], 12, 2, 35);

const flowerRng = seeded(47);
const MEADOW = Array.from({ length: 36 }, () => {
  const x = flowerRng() * S;
  return { x, y: yAt(EDGE, x) + 14 + flowerRng() * Math.max(10, S - yAt(EDGE, x) - 18), c: flowerRng() < 0.5 ? '#F6EFD2' : '#EBC95C' };
});

/* the footpath and its stone steps */
const PATH_D = 'M170 600 C200 540 300 530 330 480 S470 430 540 398';
const STEPS = [
  [184, 576], [205, 552], [240, 538], [280, 524], [312, 500], [345, 470], [390, 452], [438, 438], [484, 422], [520, 406],
].map(([x, y]) => `M${x - 9} ${y + 3} L${x + 9} ${y - 3}`).join(' ');

/* the shade tree: a round, dense canopy */
const leafRng = seeded(53);
const CANOPY = Array.from({ length: 26 }, () => ({
  x: 105 + (leafRng() - 0.5) * 130,
  y: 318 + (leafRng() - 0.5) * 100,
  r: 22 + leafRng() * 20,
  c: ['#3E6B3E', '#4E7D46', '#335C36', '#5A8A4E'][Math.floor(leafRng() * 4)],
}));

export default function NayuNayuByoChCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Nayu nayu byo ch: on a hot uphill path, a new husband strides ahead while his bride stops by a shady tree, sandals in hand, pointing at the shade"
    >
      <defs>
        <linearGradient id="nn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#86BADB" />
          <stop offset="0.55" stopColor="#D5EAF1" />
          <stop offset="1" stopColor="#F1F2E6" />
        </linearGradient>
        <radialGradient id="nn-glow">
          <stop offset="0" stopColor="#FFFBEA" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFFBEA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nn-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF5F2" stopOpacity="0" />
          <stop offset="0.5" stopColor="#EEF5F2" stopOpacity="0.7" />
          <stop offset="1" stopColor="#EEF5F2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="nn-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ADC57A" />
          <stop offset="1" stopColor="#6A8B4A" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#nn-sky)" />
      <circle cx="510" cy="86" r="120" fill="url(#nn-glow)" />
      <circle cx="510" cy="86" r="28" fill="#FFFBEA" />
      <path d="M380 70 q5 -5 10 0 q5 -5 10 0 M404 88 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#3F5466" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

      {/* summer snows, thin */}
      <path d={fillDown(FAR, S)} fill="#A9BCCB" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#91A6B8" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FFFFFF" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#DCE6EE" />)}
      <rect x="0" y="222" width={S} height="88" fill="url(#nn-mist)" />
      <path d={fillDown(MID, S)} fill="#7E9C8C" />
      <path d={trees(MID, 0, S, 8, 5, 11, 7)} fill="#7E9C8C" />

      {/* the next hill, with the motor road zigzagging up it */}
      <path d={fillDown(NEAR2, S)} fill="#93B07D" />
      <path d={trees(NEAR2, 0, S, 16, 8, 16, 11)} fill="#7C9C69" />
      <path d="M180 440 L330 404 L210 392 L350 372 L250 362" fill="none" stroke="#EDE6D2" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <g transform="translate(270 395) rotate(-5)">
        <rect x="-8" y="-6" width="16" height="7" rx="1.5" fill="#F7F4EE" />
        <rect x="-4" y="-10" width="8" height="5" rx="1" fill="#E3DED4" />
        <circle cx="-5" cy="1.5" r="2" fill="#2E2E2E" />
        <circle cx="5" cy="1.5" r="2" fill="#2E2E2E" />
      </g>

      {/* the sunny slope, the path, the meadow */}
      <path d={fillDown(EDGE, S)} fill="url(#nn-ground)" />
      <path d={`M${EDGE.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`} fill="none" stroke="#C7D98E" strokeWidth="2" />
      {MEADOW.map((f, i) => <circle key={`m${i}`} cx={f.x.toFixed(1)} cy={f.y.toFixed(1)} r="2" fill={f.c} />)}
      <path d={PATH_D} fill="none" stroke="#CDBF9C" strokeWidth="30" strokeLinecap="round" />
      <path d={PATH_D} fill="none" stroke="#E6DCC2" strokeWidth="24" strokeLinecap="round" />
      <path d={STEPS} fill="none" stroke="#C3B490" strokeWidth="2" strokeLinecap="round" />

      {/* the shade tree and its stone chautara */}
      <ellipse cx="110" cy="486" rx="92" ry="15" fill="#3D5A32" opacity="0.35" />
      <path d="M100 486 C104 440 96 410 104 376 L116 376 C114 410 120 440 120 486 Z" fill="#5E4534" />
      <path d="M108 400 C90 384 78 378 64 372 M112 392 C128 378 140 374 156 370" fill="none" stroke="#5E4534" strokeWidth="5" strokeLinecap="round" />
      {CANOPY.map((c, i) => <circle key={`c${i}`} cx={c.x.toFixed(1)} cy={c.y.toFixed(1)} r={c.r.toFixed(1)} fill={c.c} />)}
      <rect x="52" y="472" width="112" height="18" fill="#B7B0A2" />
      <path d="M52 481 L164 481 M80 472 L80 481 M112 472 L112 481 M140 472 L140 481 M66 481 L66 490 M96 481 L96 490 M128 481 L128 490 M152 481 L152 490" stroke="#9C958A" strokeWidth="1.4" />

      {/* the husband, already far up the path, walking fast */}
      <g transform="translate(470 428) scale(0.95)">
        <path d="M-4 -48 L-18 0 L-10 0 L4 -46 Z" fill="#2F3B4A" />
        <path d="M2 -48 L20 -2 L28 -2 L10 -48 Z" fill="#2F3B4A" />
        <path d="M-8 -48 L-2 -96 Q8 -102 18 -94 L14 -48 Z" fill="#8FB4D6" />
        <path d="M8 -90 Q0 -74 -6 -64" fill="none" stroke="#8FB4D6" strokeWidth="7" strokeLinecap="round" />
        <path d="M12 -90 Q22 -76 26 -66" fill="none" stroke="#8FB4D6" strokeWidth="7" strokeLinecap="round" />
        <circle cx="27" cy="-64" r="3.6" fill="#8A5A3C" />
        <path d="M14 -94 L-6 -58" stroke="#7A5228" strokeWidth="2" />
        <rect x="-16" y="-60" width="14" height="16" rx="2" fill="#B07A3A" transform="rotate(-12 -9 -52)" />
        <rect x="6" y="-104" width="8" height="8" fill="#8A5A3C" />
        <circle cx="12" cy="-112" r="10" fill="#8A5A3C" />
        <path d="M2 -114 Q8 -125 22 -115 L20 -110 Q11 -114 4 -108 Z" fill="#1E1A1A" />
        <path d="M-22 0 L-8 0 M16 -2 L30 -2" stroke="#2A2420" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* the bride, barefoot, sandals in hand, pointing at the shade */}
      <g transform="translate(222 548) scale(1.25)">
        <path d="M-18 0 L-10 -70 L12 -70 L20 0 Q0 4 -18 0 Z" fill="#C2395B" />
        <path d="M-18 0 Q0 4 20 0 L19 -7 Q0 -3 -17 -7 Z" fill="#E2B252" />
        <path d="M-10 -70 L-9 -112 Q2 -118 12 -112 L12 -70 Z" fill="#C2395B" />
        <path d="M-6 -106 Q-24 -100 -40 -108" fill="none" stroke="#C2395B" strokeWidth="8" strokeLinecap="round" />
        <circle cx="-42" cy="-108.5" r="4" fill="#8A5A3C" />
        <path d="M-33 -110 l0 6 M-30 -110 l0 6" stroke="#E2B252" strokeWidth="1.5" />
        <path d="M8 -106 Q14 -88 12 -72" fill="none" stroke="#C2395B" strokeWidth="8" strokeLinecap="round" />
        <circle cx="12" cy="-69" r="4" fill="#8A5A3C" />
        <path d="M6 -66 l12 0 l-1 4 l-3 0 l0 6 l-2 0 l0 -6 l-6 0 Z" fill="#8E1F2F" />
        <path d="M9 -61 l12 0 l-1 4 l-3 0 l0 6 l-2 0 l0 -6 l-6 0 Z" fill="#A32A3A" />
        <rect x="-3" y="-122" width="8" height="9" fill="#8A5A3C" />
        <circle cx="2" cy="-128" r="11" fill="#8A5A3C" />
        <path d="M-6 -136 Q4 -144 14 -134 L19 -100 L11 -96 L11 -122 Q7 -132 -3 -131 Z" fill="#D9506F" />
        <circle cx="-9" cy="-125" r="2.8" fill="none" stroke="#E2B252" strokeWidth="1.3" />
        <path d="M-14 2 l-6 2 M14 2 l6 2" stroke="#8A5A3C" strokeWidth="3" strokeLinecap="round" />
      </g>

      <CoverTitle lines={['Nayu nayu', 'byo ch']} />
    </svg>
  );
}
