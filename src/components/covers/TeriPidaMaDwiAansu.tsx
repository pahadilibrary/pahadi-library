import { fillDown, peakDetail, polygon, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle, TinyHouse } from './shared';

/**
 * Cover — Teri pida ma dwi aansu.
 * Night. She sits outside her door by a lantern, writing a letter on her knee.
 * Across the dark valley, on another ridge, one window is lit. A letter
 * travels between them along a dotted line under the moon.
 */

const FAR: Pt[] = [[0, 262], [80, 228], [150, 250], [230, 212], [300, 250], [380, 224], [450, 248], [520, 206], [600, 240]];
const FAR_PEAKS = [1, 3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.4));
const MID = ridge([[0, 306], [120, 290], [240, 306], [360, 286], [480, 300], [600, 290]], 12, 4, 81);

/* the other ridge, where the other one is */
const OTHER = ridge([[300, 392], [380, 336], [460, 314], [540, 320], [600, 334]], 12, 3, 83);
const OTHER_PATH = polygon([...OTHER, [600, 420], [300, 420]]);

/* her side */
const GROUND = ridge([[0, 505], [200, 500], [400, 512], [600, 520]], 12, 2, 85);

const starRng = seeded(91);
const STARS = Array.from({ length: 46 }, () => ({
  x: starRng() * S,
  y: 10 + starRng() * 210,
  r: 0.6 + starRng() * 1.2,
  o: 0.35 + starRng() * 0.6,
}));

const OTHER_HOUSE_X = 505;

export default function TeriPidaMaDwiAansuCover({ className }: { className?: string }) {
  const otherHouseY = yAt(OTHER, OTHER_HOUSE_X) + 10;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Teri pida ma dwi aansu: at night a woman sits by a lantern outside her door writing a letter, while across the valley a single window is lit and a letter travels between them"
    >
      <defs>
        <linearGradient id="tp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0D131B" />
          <stop offset="0.6" stopColor="#1F2E46" />
          <stop offset="1" stopColor="#2F4466" />
        </linearGradient>
        <radialGradient id="tp-moonglow">
          <stop offset="0" stopColor="#E2C27A" stopOpacity="0.35" />
          <stop offset="1" stopColor="#E2C27A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tp-lamp">
          <stop offset="0" stopColor="#F3B867" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F3B867" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tp-door" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EDB264" />
          <stop offset="1" stopColor="#B9682F" />
        </linearGradient>
        <linearGradient id="tp-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B3D58" stopOpacity="0" />
          <stop offset="0.5" stopColor="#3A5072" stopOpacity="0.7" />
          <stop offset="1" stopColor="#2B3D58" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#tp-sky)" />
      {STARS.map((s, i) => (
        <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#FFFFFF" opacity={s.o.toFixed(2)} />
      ))}

      {/* the moon */}
      <circle cx="470" cy="108" r="70" fill="url(#tp-moonglow)" />
      <path d="M470 86 A22 22 0 1 0 491 115 A18 18 0 0 1 470 86 Z" fill="#E2C27A" />

      {/* moonlit snows */}
      <path d={fillDown(FAR, S)} fill="#34465C" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#273648" opacity="0.7" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#C9D4DE" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#95A4B4" />)}
      <rect x="0" y="240" width={S} height="90" fill="url(#tp-mist)" />
      <path d={fillDown(MID, S)} fill="#24324A" />
      <path d={trees(MID, 0, S, 8, 5, 11, 17)} fill="#24324A" />
      <rect x="0" y="300" width={S} height="70" fill="url(#tp-mist)" />

      {/* the other ridge and its one lit window */}
      <path d={OTHER_PATH} fill="#1B2737" />
      <path d={trees(OTHER, 300, S, 8, 7, 14, 19)} fill="#1B2737" />
      <TinyHouse x={OTHER_HOUSE_X} y={otherHouseY} wall="#2A3444" roof="#141B26" lit="#F6C66B" scale={1.2} />

      <rect x="0" y="370" width={S} height="110" fill="url(#tp-mist)" />

      {/* a letter travelling between them */}
      <path d="M214 428 C292 330 420 302 498 312" fill="none" stroke="#E2C27A" strokeWidth="1.8" strokeDasharray="2 7" strokeLinecap="round" opacity="0.75" />
      <g transform="translate(352 330) rotate(-14)">
        <rect x="-12" y="-8" width="24" height="16" rx="1.5" fill="#F4EBD8" />
        <path d="M-12 -8 L0 2 L12 -8" fill="none" stroke="#B9AE98" strokeWidth="1.4" />
      </g>

      {/* her side of the valley */}
      <path d={fillDown(GROUND, S)} fill="#121A24" />
      <circle cx="230" cy="500" r="120" fill="url(#tp-lamp)" />

      {/* her house, the door open and lamplit */}
      <rect x="0" y="330" width="160" height="176" fill="#263040" />
      <rect x="0" y="360" width="160" height="7" fill="#3A2E28" />
      <rect x="0" y="420" width="160" height="7" fill="#3A2E28" />
      <rect x="0" y="470" width="160" height="7" fill="#3A2E28" />
      <path d="M0 312 L192 344 L192 352 L0 322 Z" fill="#161E2A" />
      <rect x="56" y="392" width="62" height="114" fill="url(#tp-door)" stroke="#3A2E28" strokeWidth="4" />
      <path d="M56 506 L118 506 L150 562 L28 562 Z" fill="#E9A85A" opacity="0.16" />

      {/* her, writing on her knee */}
      <g transform="translate(150 506) scale(1.4)">
        <path d="M-16 2 L-12 -20 L24 -26 Q32 -24 32 -16 L36 6 Q10 8 -16 2 Z" fill="#4A3A6A" />
        <path d="M-12 -20 L-8 -66 Q4 -72 16 -66 L18 -22 Z" fill="#4A3A6A" />
        <path d="M-8 -62 Q4 -72 16 -66 L-4 -24 L-12 -24 Z" fill="#6E5440" />
        <rect x="-1" y="-77" width="8" height="9" fill="#7A4E35" />
        <circle cx="4" cy="-85" r="11" fill="#7A4E35" />
        <circle cx="9" cy="-85" r="7" fill="#E9A85A" opacity="0.28" />
        <path d="M-8 -87 Q-6 -101 6 -99 Q14 -97 14 -91 Q6 -93 2 -85 L0 -71 Q-8 -67 -12 -63 Q-14 -77 -8 -87 Z" fill="#6B2A3A" />
        <circle cx="14.5" cy="-82" r="2.6" fill="none" stroke="#E2C27A" strokeWidth="1.2" />
        <g transform="translate(16 -36) rotate(-12)">
          <rect x="0" y="0" width="22" height="15" fill="#F4EBD8" />
          <path d="M3 4 L18 4 M3 8 L16 8 M3 12 L13 12" stroke="#B9AE98" strokeWidth="1" />
        </g>
        <path d="M10 -62 Q20 -44 26 -32" fill="none" stroke="#4A3A6A" strokeWidth="8" strokeLinecap="round" />
        <circle cx="27" cy="-31" r="4" fill="#7A4E35" />
        <path d="M27 -31 L33 -39" stroke="#2A2A2A" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* the lantern */}
      <g transform="translate(232 506)">
        <path d="M-7 -30 Q0 -42 7 -30" fill="none" stroke="#3A2E28" strokeWidth="2" />
        <rect x="-7" y="-30" width="14" height="4" fill="#3A2E28" />
        <ellipse cx="0" cy="-16" rx="9" ry="12" fill="#F6D08A" />
        <ellipse cx="0" cy="-16" rx="3" ry="6" fill="#FFF6D6" />
        <rect x="-8" y="-6" width="16" height="6" fill="#3A2E28" />
      </g>

      <CoverTitle lines={['Teri pida ma', 'dwi aansu']} color="#F4EBD8" overlineColor="#AFC0D6" />
    </svg>
  );
}
