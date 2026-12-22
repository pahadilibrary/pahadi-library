import { fillDown, peakDetail, polygon, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle, TinyHouse } from './shared';

/**
 * Cover — Jamna paar bijori.
 * Across the Yamuna, bijori bushes hang heavy with dark-blue berries (some
 * still green). On the near bank she points at them, an empty basket in her
 * other hand; her husband scratches the back of his head and looks at the
 * river running full between them and the berries.
 */

const FAR: Pt[] = [[0, 232], [70, 214], [140, 228], [220, 204], [300, 224], [380, 176], [440, 206], [510, 146], [570, 190], [600, 178]];
const FAR_PEAKS = [3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.4));
const MID = ridge([[0, 266], [110, 248], [220, 266], [330, 240], [450, 254], [600, 236]], 12, 4, 211);

/* the far bank, rising to the right */
const BANK = ridge([[0, 352], [120, 342], [240, 330], [360, 302], [480, 272], [600, 252]], 12, 3, 213);
/* waterlines */
const WATER_TOP: Pt[] = [[0, 380], [150, 376], [300, 372], [450, 368], [600, 364]];
const WATER_BOTTOM: Pt[] = [[600, 442], [450, 446], [300, 452], [150, 456], [0, 462]];

const rng = seeded(217);

/* white water: short curls across the river */
const CURLS = Array.from({ length: 34 }, () => {
  const x = rng() * 590;
  const top = yAt(WATER_TOP, x);
  const y = top + 8 + rng() * 70;
  return { x, y, w: 12 + rng() * 22 };
});

const BLUE = ['#232B5E', '#2E3A7A', '#1D2450', '#34428C'];
const HALF = '#5E4683';
const GREEN = '#9BB65E';

/* bijori bushes on the far bank: [x, y, radius] */
const BUSHES: [number, number, number][] = [
  [380, 330, 10], [446, 314, 11], [522, 298, 13], [576, 286, 12],
  [428, 352, 20], [488, 345, 26], [548, 338, 22], [590, 330, 15],
];

const BERRIES = BUSHES.map(([x, y, r]) =>
  Array.from({ length: Math.round(r * 1.3) }, () => {
    const a = rng() * Math.PI * 2;
    const d = Math.sqrt(rng()) * r * 0.85;
    const roll = rng();
    const fill = roll < 0.68 ? BLUE[Math.floor(rng() * BLUE.length)] : roll < 0.84 ? HALF : GREEN;
    return { x: x + Math.cos(a) * d, y: y + Math.sin(a) * d * 0.8, r: Math.max(1.6, r / 8.5), fill };
  }),
);

const PEBBLES = Array.from({ length: 22 }, () => {
  const x = rng() * 600;
  return { x, y: yAt([[0, 462], [150, 456], [300, 452], [450, 446], [600, 442]], x) + 4 + rng() * 12, rx: 4 + rng() * 7 };
});

const TUFTS = Array.from({ length: 16 }, () => ({ x: 20 + rng() * 560, y: 500 + rng() * 96 }));

/* her: brown skin, indigo blouse, mustard waistcoat, dark green ghaghra, hair in a plait */
const HER_SKIN = '#B07850';
/* him: darker brown, oatmeal kurta, brown wool waistcoat, black cap */
const HIS_SKIN = '#7E5236';

export default function JamnaPaarBijoriCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Jamna paar bijori: a woman points across the swollen Yamuna at bushes heavy with dark-blue bijori berries, while her husband scratches his head"
    >
      <defs>
        <linearGradient id="jb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BCD3E0" />
          <stop offset="0.6" stopColor="#E9E7DA" />
          <stop offset="1" stopColor="#EFE2C6" />
        </linearGradient>
        <radialGradient id="jb-glow">
          <stop offset="0" stopColor="#FFF4D8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF4D8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jb-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EDF0EA" stopOpacity="0" />
          <stop offset="0.5" stopColor="#EDF0EA" stopOpacity="0.7" />
          <stop offset="1" stopColor="#EDF0EA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="jb-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7EA5AE" />
          <stop offset="1" stopColor="#4C7A88" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#jb-sky)" />
      <circle cx="470" cy="92" r="80" fill="url(#jb-glow)" />
      <circle cx="470" cy="92" r="20" fill="#FFF4D8" />

      {/* the snows */}
      <path d={fillDown(FAR, S)} fill="#B4C1CC" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#9AAAB8" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FFFFFF" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#DCE4EB" />)}
      <rect x="0" y="206" width={S} height="80" fill="url(#jb-mist)" />
      <path d={fillDown(MID, S)} fill="#8FA49C" />
      <path d={trees(MID, 0, S, 8, 5, 11, 219)} fill="#8FA49C" />
      <rect x="0" y="240" width={S} height="60" fill="url(#jb-mist)" />

      {/* the far bank: pines up top, bijori bushes down by the water */}
      <path d={fillDown(BANK, S)} fill="#7E9862" />
      <path d={trees(BANK, 0, 330, 11, 9, 17, 223)} fill="#5F7B4E" />
      <path d={trees(BANK, 330, 600, 14, 10, 18, 227)} fill="#5F7B4E" />
      <TinyHouse x={556} y={262} scale={1.4} />
      <path d={`M0 ${yAt(BANK, 0) + 20} Q200 ${yAt(BANK, 200) + 26} 360 ${yAt(BANK, 360) + 30}`} fill="none" stroke="#6F8A55" strokeWidth="10" opacity="0.5" />

      {BUSHES.map(([x, y, r], i) => (
        <g key={`b${i}`}>
          <circle cx={x - r * 0.5} cy={y + r * 0.2} r={r * 0.72} fill="#36513A" />
          <circle cx={x + r * 0.5} cy={y + r * 0.25} r={r * 0.7} fill="#36513A" />
          <circle cx={x} cy={y - r * 0.18} r={r * 0.82} fill="#41603F" />
          <circle cx={x - r * 0.25} cy={y - r * 0.4} r={r * 0.4} fill="#4E7049" />
          {BERRIES[i].map((b, j) => (
            <g key={`be${j}`}>
              <circle cx={b.x.toFixed(1)} cy={b.y.toFixed(1)} r={b.r.toFixed(1)} fill={b.fill} />
              {b.fill !== GREEN ? <circle cx={(b.x - b.r * 0.35).toFixed(1)} cy={(b.y - b.r * 0.35).toFixed(1)} r={(b.r * 0.3).toFixed(1)} fill="#9AA6D6" opacity="0.8" /> : null}
            </g>
          ))}
        </g>
      ))}

      {/* the Yamuna, running full */}
      <path d={polygon([...WATER_TOP, ...WATER_BOTTOM])} fill="url(#jb-water)" />
      <path d={`M0 381 L600 365`} stroke="#A9C6CC" strokeWidth="2.5" opacity="0.8" />
      {CURLS.map((c, i) => (
        <path
          key={`w${i}`}
          d={`M${c.x.toFixed(1)} ${c.y.toFixed(1)} q${(c.w / 2).toFixed(1)} -5 ${c.w.toFixed(1)} 0`}
          fill="none"
          stroke="#EAF3F2"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.75"
        />
      ))}
      {[[110, 420, 16], [262, 404, 12], [398, 426, 18], [540, 398, 11]].map(([x, y, r], i) => (
        <g key={`rk${i}`}>
          <ellipse cx={x} cy={y + r * 0.3} rx={r * 1.7} ry={r * 0.55} fill="#F2F7F5" opacity="0.8" />
          <path d={`M${x - r} ${y + 3} Q${x - r * 0.7} ${y - r * 0.7} ${x} ${y - r * 0.8} Q${x + r * 0.8} ${y - r * 0.6} ${x + r} ${y + 3} Z`} fill="#8A8B86" />
          <path d={`M${x - r * 0.4} ${y - r * 0.55} Q${x} ${y - r * 0.85} ${x + r * 0.5} ${y - r * 0.5}`} fill="none" stroke="#A9AAA4" strokeWidth="2" />
        </g>
      ))}

      {/* the near bank */}
      <path d={polygon([[0, 462], [150, 456], [300, 452], [450, 446], [600, 442], [600, 600], [0, 600]])} fill="#A5AC78" />
      <path d="M0 470 L600 450 L600 462 L0 482 Z" fill="#B9B3A2" opacity="0.7" />
      {PEBBLES.map((p, i) => <ellipse key={`p${i}`} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} rx={p.rx.toFixed(1)} ry={(p.rx * 0.5).toFixed(1)} fill="#C9C2B2" />)}
      <path d="M90 600 C130 560 180 540 260 524 S420 498 520 470" fill="none" stroke="#C7BE9F" strokeWidth="14" strokeLinecap="round" opacity="0.7" />
      {TUFTS.map((t, i) => (
        <path key={`t${i}`} d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l-4 -10 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -12 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l4 -10`} stroke="#7F8C55" strokeWidth="1.6" strokeLinecap="round" />
      ))}

      {/* him: unsure, hand at the back of his head */}
      <g transform="translate(196 588) scale(1.6)">
        <path d="M-10 0 L-8 -58 L0 -58 L-2 0 Z" fill="#E4DCCB" />
        <path d="M2 0 L1 -58 L9 -58 L10 0 Z" fill="#DAD1BF" />
        <ellipse cx="-4" cy="0.5" rx="7" ry="2.6" fill="#3E2E24" />
        <ellipse cx="8" cy="0.5" rx="7" ry="2.6" fill="#3E2E24" />
        <path d="M-13 -48 L-12 -110 Q0 -116 12 -110 L13 -48 Z" fill="#CFC8B6" />
        <path d="M-12 -62 L-11 -108 Q-6 -112 -2 -112 L-1 -62 Z" fill="#6A4E3A" />
        <path d="M3 -62 L3 -112 Q8 -111 11 -108 L12 -62 Z" fill="#6A4E3A" />
        <circle cx="3.6" cy="-98" r="0.9" fill="#D9C9A6" />
        <circle cx="3.6" cy="-88" r="0.9" fill="#D9C9A6" />
        <circle cx="3.6" cy="-78" r="0.9" fill="#D9C9A6" />
        <path d="M10 -106 Q16 -88 14 -72" fill="none" stroke="#CFC8B6" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="14" cy="-69" r="3.6" fill={HIS_SKIN} />
        <rect x="-3" y="-122" width="7" height="10" fill={HIS_SKIN} />
        <circle cx="1" cy="-129" r="10.5" fill={HIS_SKIN} />
        <path d="M-9.5 -131 Q-11 -124 -7 -119 L-4 -121 Q-7 -126 -6 -131 Z" fill="#231D1A" />
        <path d="M-10.5 -133 L-9.5 -142 Q1 -146 11.5 -142 L12 -133 Q1 -136 -10.5 -133 Z" fill="#2D2B2E" />
        <path d="M6.5 -124.5 q3 1.2 5.5 -0.4" fill="none" stroke="#231D1A" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M-10 -106 L-21 -123 L-11 -133" fill="none" stroke="#CFC8B6" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-10" cy="-133" r="3.5" fill={HIS_SKIN} />
      </g>

      {/* her: pointing across the river, empty basket in hand */}
      <g transform="translate(334 590) scale(1.6)">
        <path d="M-8 -118 Q-15 -98 -12 -78 L-13 -72" fill="none" stroke="#231D1A" strokeWidth="4" strokeLinecap="round" />
        <path d="M-13 -73 l-2 7 M-13 -73 l0 7 M-13 -73 l2 7" stroke="#3E6E6A" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M-17 0 L-11 -64 L12 -64 L20 0 Q2 4 -17 0 Z" fill="#3F5A45" />
        <path d="M-17 0 Q2 4 20 0 L19.4 -5 Q2 -1 -16.5 -5 Z" fill="#C9973A" />
        <path d="M15 0 l8 1 l-1 2.4 l-8 0 Z" fill={HER_SKIN} />
        <path d="M-11 -64 L-9 -104 Q2 -110 13 -104 L13 -64 Z" fill="#47608A" />
        <path d="M-11 -64 L-9 -103 Q-4 -107 0 -107 L1 -64 Z" fill="#C9973A" />
        <path d="M6 -64 L6 -107 Q10 -106 13 -104 L13 -64 Z" fill="#C9973A" />
        <path d="M-12 -68 L14 -68 L14 -62 L-12 -62 Z" fill="#2F4434" />
        <path d="M-8 -100 Q-14 -84 -13 -70" fill="none" stroke="#47608A" strokeWidth="7" strokeLinecap="round" />
        <circle cx="-13" cy="-67" r="3.6" fill={HER_SKIN} />
        <path d="M-21 -60 Q-13 -72 -5 -60" fill="none" stroke="#8C6A3E" strokeWidth="1.4" />
        <path d="M-23 -61 L-3 -61 L-6 -45 L-20 -45 Z" fill="#B8925A" />
        <path d="M-22 -56 L-4 -56 M-21 -51 L-5 -51" stroke="#9A7744" strokeWidth="1.1" />
        <rect x="-1" y="-116" width="8" height="9" fill={HER_SKIN} />
        <circle cx="3" cy="-123" r="10.5" fill={HER_SKIN} />
        <path d="M-7 -124 Q-6 -136 5 -135 Q14 -134 14 -126 Q8 -129 2 -126 L-1 -116 Q-7 -116 -9 -120 Z" fill="#231D1A" />
        <circle cx="5" cy="-130.5" r="1.4" fill="#C8CCD2" />
        <circle cx="4" cy="-117.5" r="1.2" fill="#C8CCD2" />
        <path d="M8 -101 Q26 -116 42 -131" fill="none" stroke="#47608A" strokeWidth="7" strokeLinecap="round" />
        <circle cx="44" cy="-133" r="3.6" fill={HER_SKIN} />
        <path d="M46 -135 L52 -140" stroke={HER_SKIN} strokeWidth="2" strokeLinecap="round" />
      </g>

      <CoverTitle lines={['Jamna paar', 'bijori']} overline="JAUNPURI GARHWALI" />
    </svg>
  );
}
