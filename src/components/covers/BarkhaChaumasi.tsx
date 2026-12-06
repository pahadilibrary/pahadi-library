import { fillDown, polygon, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Barkha chaumasi.
 * The monsoon. Mist closes around the deodar forest and rain is falling.
 * She stands by the goat pen at the edge of the village, a woollen blanket over
 * her head, looking across the valley; far off on a ridge path, a small figure
 * with a pack walks away to his duty. Sheep graze on the wet slope.
 */

const FAR = ridge([[0, 262], [90, 238], [180, 254], [270, 232], [360, 250], [450, 228], [540, 246], [600, 236]], 14, 4, 201);
const MID = ridge([[0, 304], [120, 284], [240, 304], [360, 280], [480, 300], [600, 286]], 10, 4, 203);

/* the far ridge, with the path he is walking */
const AWAY = ridge([[300, 404], [380, 352], [470, 332], [560, 338], [600, 346]], 12, 2.5, 205);
const AWAY_PATH = polygon([...AWAY, [600, 440], [300, 440]]);

/* her slope, lush with the rains */
const EDGE = ridge([[0, 440], [150, 432], [300, 446], [450, 458], [600, 470]], 12, 2, 207);

const rng = seeded(211);
const RAIN = Array.from({ length: 150 }, () => {
  const x = rng() * (S + 60);
  const y = rng() * S;
  const len = 10 + rng() * 12;
  return `M${x.toFixed(1)} ${y.toFixed(1)} l${(-len * 0.28).toFixed(1)} ${len.toFixed(1)}`;
}).join(' ');
const GRASS = Array.from({ length: 40 }, () => {
  const x = rng() * S;
  const y = yAt(EDGE, x) + 18 + rng() * Math.max(10, S - yAt(EDGE, x) - 22);
  return `M${x.toFixed(1)} ${y.toFixed(1)} q-2 -6 -4 -9 M${(x + 3).toFixed(1)} ${y.toFixed(1)} q0 -7 1 -11 M${(x + 6).toFixed(1)} ${y.toFixed(1)} q2 -5 5 -8`;
}).join(' ');

function Goat({ x, y, coat, flip = false }: { x: number; y: number; coat: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx="0" cy="-10" rx="16" ry="9" fill={coat} />
      <path d="M-12 -14 L-20 -22 L-16 -12 Z" fill={coat} />
      <ellipse cx="-21" cy="-21" rx="6" ry="4.6" fill={coat} />
      <path d="M-19 -25 q2 -6 7 -7 M-22 -25 q0 -6 4 -9" fill="none" stroke="#5A4A3A" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="-17" cy="-19" rx="3" ry="1.5" fill={coat} transform="rotate(30 -17 -19)" />
      <circle cx="-23" cy="-22" r="0.9" fill="#1E1A18" />
      <path d="M15 -14 q5 -2 6 -7" fill="none" stroke={coat} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function Sheep({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-10 -2 L-10 6 M-4 -2 L-4 7 M6 -2 L6 7 M11 -2 L11 6" stroke="#3A3533" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="-8" cy="-8" r="7" fill="#E9E5DC" />
      <circle cx="1" cy="-10" r="8" fill="#F1EEE7" />
      <circle cx="10" cy="-8" r="6.5" fill="#E9E5DC" />
      <circle cx="2" cy="-3" r="7" fill="#DCD7CC" />
      <ellipse cx="-17" cy="-2" rx="5" ry="3.6" transform="rotate(35 -17 -2)" fill="#3A3533" />
    </g>
  );
}

export default function BarkhaChaumasiCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Barkha chaumasi: in the monsoon rain, a woman with a blanket over her head stands by the goat pen looking across the misty valley, while far away a man walks along a ridge path to his duty"
    >
      <defs>
        <linearGradient id="bc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A6B2B5" />
          <stop offset="0.6" stopColor="#CCD4D1" />
          <stop offset="1" stopColor="#DCE1DB" />
        </linearGradient>
        <linearGradient id="bc-fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3E8E4" stopOpacity="0" />
          <stop offset="0.5" stopColor="#E3E8E4" stopOpacity="0.88" />
          <stop offset="1" stopColor="#E3E8E4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bc-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5F8B54" />
          <stop offset="1" stopColor="#3B6236" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#bc-sky)" />

      {/* ranges half-lost in cloud */}
      <path d={fillDown(FAR, S)} fill="#A3B0B0" />
      <rect x="0" y="214" width={S} height="110" fill="url(#bc-fog)" />

      {/* the deodar forest, mist closing around it */}
      <path d={fillDown(MID, S)} fill="#5F7D6A" />
      <path d={trees(MID, 0, S, 6, 8, 16, 213)} fill="#5F7D6A" />
      <rect x="0" y="276" width={S} height="96" fill="url(#bc-fog)" />
      <rect x="0" y="300" width={S} height="70" fill="url(#bc-fog)" />

      {/* the far ridge and the path he walks */}
      <path d={AWAY_PATH} fill="#789670" />
      <path d={trees(AWAY, 300, 560, 12, 8, 14, 215)} fill="#678660" />
      <path d="M330 394 C400 372 460 352 572 340" fill="none" stroke="#D6D0BC" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(512 351)">
        <rect x="-2.4" y="-11" width="4.8" height="11" rx="1" fill="#4E5A3E" />
        <rect x="-5.6" y="-10" width="3.6" height="6" rx="1" fill="#6B5A3E" />
        <circle cx="0" cy="-13.5" r="2.4" fill="#B07A55" />
      </g>

      <rect x="0" y="384" width={S} height="80" fill="url(#bc-fog)" />

      {/* her slope */}
      <path d={fillDown(EDGE, S)} fill="url(#bc-ground)" />
      <path d={GRASS} fill="none" stroke="#7FA96E" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
      <ellipse cx="330" cy="548" rx="46" ry="7" fill="#9DB6AE" opacity="0.5" />

      {/* the goat pen: goats behind a low stone wall and a wooden fence */}
      <Goat x={98} y={478} coat="#EDEAE2" />
      <Goat x={150} y={474} coat="#2E2A28" flip />
      <Goat x={204} y={472} coat="#8A5E3C" />
      <path d="M60 456 L60 482 M100 455 L100 481 M140 454 L140 480 M180 453 L180 479 M220 452 L220 478" stroke="#6B4A2E" strokeWidth="4" strokeLinecap="round" />
      <path d="M58 462 L222 458 M58 472 L222 468" stroke="#6B4A2E" strokeWidth="2.5" />
      <path d="M50 500 L240 494 L240 474 L50 480 Z" fill="#8E877C" />
      <path d="M50 490 L240 485 M90 480 L88 499 M140 478 L138 497 M190 476 L188 495" stroke="#79726A" strokeWidth="1.4" />

      {/* sheep grazing on the wet slope */}
      <Sheep x={392} y={526} />
      <Sheep x={462} y={540} />
      <Sheep x={530} y={530} />

      {/* her, a striped blanket over her head against the rain, looking across */}
      <g transform="translate(272 502) scale(1.6)">
        <path d="M-18 0 L-12 -64 L14 -64 L22 0 Q2 4 -18 0 Z" fill="#3F5B4A" />
        <path d="M-18 0 Q2 4 22 0 L21 -6 Q2 -2 -17 -6 Z" fill="#2F4638" />
        <path d="M-12 -64 L-10 -104 Q2 -110 13 -104 L14 -64 Z" fill="#7A5A44" />
        <path d="M-9 -122 Q-6 -141 8 -140 Q21 -138 22 -122 L22 -106 L18 -70 L-14 -66 L-16 -100 Q-15 -114 -9 -122 Z" fill="#4A4A4E" />
        <path d="M-15 -100 L18 -104 M-15 -90 L18 -93 M-14 -80 L18 -82" stroke="#6C6A6E" strokeWidth="2" />
        <ellipse cx="13" cy="-117" rx="7" ry="9" fill="#D9A37C" />
        <path d="M7 -124 Q13 -129 19 -124" fill="none" stroke="#2A2420" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M7 -128 Q21 -130 22 -116 Q22 -105 14 -104" fill="none" stroke="#38383C" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="16" cy="-97" r="3.6" fill="#D9A37C" />
        <path d="M16 0 l7 1 l-1 2.4 l-7 0 Z" fill="#2A2622" />
      </g>

      {/* the rain, over everything */}
      <path d={RAIN} stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.38" />

      <CoverTitle lines={['Barkha', 'chaumasi']} color="#22302A" overlineColor="#4A5A52" />
    </svg>
  );
}
