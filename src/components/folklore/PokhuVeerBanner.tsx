import { fillDown, ridge, seeded, yAt } from '@/lib/landscape';

/**
 * Banner — Pokhu Veer.
 * Dusk at Naitwar, on the day it was this house's turn. The father stands in
 * the lamp-lit doorway; the mother kneels in the courtyard, her face in her
 * hands, her son beside her, the one who was to be given. And up the path
 * goes the Brahmin from Gundiyat in his place, a potli of mustard seed in his
 * hand, toward the stone on the ridge where the offering was made. Over the
 * ridge across, and nowhere else, a storm has settled; a long arm of its mist
 * reaches toward the stone.
 *
 * Drawn on a 1200 × 500 canvas; the page crops it (slice) on phones, keeping
 * the house, the family, the Brahmin and the stone.
 */

const W = 1200;
const H = 500;
const rng = seeded(1201);

const STARS = Array.from({ length: 60 }, () => {
  const x = rng() * 820;
  const y = rng() * 170;
  return { x, y, r: 0.5 + rng() * 1, o: (0.2 + rng() * 0.5) * (1 - y / 220) };
});

const FAR = ridge([[0, 300], [80, 282], [170, 296], [250, 270], [330, 292], [420, 280], [520, 300], [620, 288], [720, 302], [820, 294], [900, 306], [1000, 296], [1100, 310], [1200, 300]], 14, 4, 1203);
const MID = ridge([[0, 334], [120, 322], [240, 336], [360, 326], [480, 342], [600, 334], [720, 350], [840, 344], [960, 356], [1200, 350]], 12, 3, 1205);
const ACROSS = ridge([[820, 420], [880, 352], [930, 290], [980, 236], [1020, 228], [1070, 256], [1130, 280], [1200, 276]], 10, 4, 1207);
const VALLEY_BACK = ridge([[0, 372], [140, 362], [280, 374], [420, 382], [560, 398], [680, 420], [760, 452], [820, 500]], 10, 3, 1209);
const SPUR = ridge([[520, 500], [600, 462], [670, 424], [730, 386], [776, 356], [812, 342], [846, 340], [880, 350], [926, 380], [980, 430], [1030, 500]], 8, 2, 1211);
const TERRACE = ridge([[0, 446], [140, 440], [300, 452], [450, 462], [560, 474], [640, 500]], 10, 2, 1213);

/* the storm, settled on the ridge across and nowhere else */
const STORM = Array.from({ length: 52 }, (_, i) => {
  const t = i / 51;
  const x = 770 + t * 460 + (rng() - 0.5) * 40;
  const y = 40 + Math.sin(t * Math.PI) * -24 + rng() * 150;
  return { x, y, r: (30 + rng() * 50) * (t < 0.4 ? 0.45 + t * 1.4 : 1) };
});
const STORM_TOPS = STORM.filter((p) => p.y < 110).map((p) => ({ x: p.x - p.r * 0.25, y: p.y - p.r * 0.35, r: p.r * 0.62 }));

const TREES = [
  ...Array.from({ length: 26 }, () => {
    const x = rng() * 760;
    return { x, y: yAt(VALLEY_BACK, x) + 6 + rng() * 30, h: 9 + rng() * 9, c: '#2F2E48' };
  }),
  ...Array.from({ length: 22 }, () => {
    const x = 880 + rng() * 320;
    return { x, y: yAt(ACROSS, x) + 10 + rng() * 60, h: 9 + rng() * 8, c: '#1C1C2E' };
  }),
].filter((t) => t.x > 590 || t.y < yAt(TERRACE, t.x) - 2);

const SPUR_TREES = [[612, 470, 22], [592, 486, 18], [936, 404, 20], [962, 426, 24], [904, 384, 16]] as const;

/* the other houses of the village, shut tight */
const HOUSES: [number, number, number][] = [[46, 446, 1.7], [104, 438, 1.5], [168, 448, 1.8], [236, 452, 1.4]];

/* the path, from the courtyard up the spur to the stone */
const PATH = 'M596 480 Q640 474 664 452 Q688 430 716 416 Q752 398 766 378 Q780 356 812 346';

/* the mist that pours off the storm and comes down the mountain across, toward the Brahmin */
const REACH = Array.from({ length: 30 }, (_, i) => {
  const t = i / 29;
  const x = (1 - t) * (1 - t) * 1050 + 2 * (1 - t) * t * 930 + t * t * 872;
  const y = (1 - t) * (1 - t) * 196 + 2 * (1 - t) * t * 220 + t * t * 318;
  return { x: x + (rng() - 0.5) * 6, y: y + (rng() - 0.5) * 5, r: 36 - t * 27 };
});

const BRAHMIN_SKIN = '#C9976F';
const MOTHER_SKIN = '#B07A58';
const SON_SKIN = '#BE8762';

export default function PokhuVeerBanner({
  className,
  viewBox = `0 0 ${W} ${H}`,
  title = true,
}: {
  className?: string;
  viewBox?: string;
  /** Speak the description to screen readers (off when the image is decorative) */
  title?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={
        title
          ? 'Pokhu Veer: at dusk in the village, a mother kneels weeping in her courtyard beside her son while the father stands in the lamp-lit doorway. A Brahmin walks up the path in the boy’s place, toward the stone on the ridge, and over the ridge across a dark storm has settled.'
          : undefined
      }
    >
      <defs>
        <linearGradient id="pv-sky" x1="0" y1="0" x2="0" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1D2240" />
          <stop offset="0.42" stopColor="#3D3B62" />
          <stop offset="0.74" stopColor="#8C6A7A" />
          <stop offset="1" stopColor="#D99B72" />
        </linearGradient>
        <radialGradient id="pv-afterglow">
          <stop offset="0" stopColor="#F4B57C" stopOpacity="0.6" />
          <stop offset="1" stopColor="#F4B57C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pv-dark">
          <stop offset="0" stopColor="#11111E" stopOpacity="0.85" />
          <stop offset="1" stopColor="#11111E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pv-lamp">
          <stop offset="0" stopColor="#F6BD6A" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#F6BD6A" stopOpacity="0.22" />
          <stop offset="1" stopColor="#F6BD6A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pv-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8A82A6" stopOpacity="0" />
          <stop offset="0.5" stopColor="#8A82A6" stopOpacity="0.32" />
          <stop offset="1" stopColor="#8A82A6" stopOpacity="0" />
        </linearGradient>
        <filter id="pv-blur-l" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="pv-blur-m" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        <filter id="pv-blur-s" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        <radialGradient id="pv-vignette" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#0A0A14" stopOpacity="0" />
          <stop offset="1" stopColor="#0A0A14" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      <rect width={W} height={H} fill="url(#pv-sky)" />
      <circle cx="140" cy="330" r="420" fill="url(#pv-afterglow)" />
      <circle cx="1020" cy="150" r="460" fill="url(#pv-dark)" />
      {STARS.map((s, i) => (
        <circle key={`st${i}`} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#EEE9F8" opacity={s.o.toFixed(2)} />
      ))}
      <circle cx="318" cy="126" r="2.2" fill="#FBF1DC" />

      {/* the far ranges, the last light on the left */}
      <path d={fillDown(FAR, H)} fill="#6C6788" />
      <path d={`M${FAR.slice(0, 8).map(([x, y]) => `${x} ${y.toFixed(1)}`).join(' L')}`} fill="none" stroke="#D7A3A0" strokeWidth="1.6" opacity="0.55" />
      <path d={fillDown(MID, H)} fill="#55526F" />
      <rect x="0" y="300" width={W} height="80" fill="url(#pv-mist)" />

      {/* the ridge across, and the storm sitting on it */}
      <path d={fillDown(ACROSS, H)} fill="#2C2B42" />
      {/* the storm, in soft billows, lit faintly along their tops */}
      <g filter="url(#pv-blur-m)">
        {STORM.map((p, i) => <circle key={`sm${i}`} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} fill="#25243B" />)}
      </g>
      <g filter="url(#pv-blur-l)" opacity="0.55">
        {STORM_TOPS.map((p, i) => <circle key={`sl${i}`} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} fill="#4A4668" />)}
      </g>
      {/* rain falling only on the mountain across */}
      <g filter="url(#pv-blur-l)" opacity="0.5">
        {[880, 930, 985, 1040, 1095, 1150, 1200].map((x, i) => (
          <path key={`rn${i}`} d={`M${x} 200 Q${x - 14} 250 ${x - 34} ${300 + (i % 3) * 12}`} fill="none" stroke="#3E3C5C" strokeWidth={26 - (i % 3) * 6} strokeLinecap="round" />
        ))}
      </g>
      {/* a flash, deep inside it */}
      <circle cx="1080" cy="150" r="60" fill="#B9B2E6" opacity="0.12" filter="url(#pv-blur-l)" />
      <path d="M1088 112 L1076 144 L1086 147 L1070 184 L1081 186 L1066 220" fill="none" stroke="#E4DFF8" strokeWidth="1.4" opacity="0.55" strokeLinejoin="round" />
      {TREES.filter((t) => t.c === '#1C1C2E').map((t, i) => (
        <path key={`ta${i}`} d={`M${t.x.toFixed(1)} ${(t.y - t.h).toFixed(1)} L${(t.x + t.h * 0.3).toFixed(1)} ${t.y.toFixed(1)} L${(t.x - t.h * 0.3).toFixed(1)} ${t.y.toFixed(1)} Z`} fill={t.c} />
      ))}

      {/* the valley behind the village */}
      <path d={fillDown(VALLEY_BACK, H)} fill="#3A3854" />
      {TREES.filter((t) => t.c === '#2F2E48').map((t, i) => (
        <path key={`tv${i}`} d={`M${t.x.toFixed(1)} ${(t.y - t.h).toFixed(1)} L${(t.x + t.h * 0.3).toFixed(1)} ${t.y.toFixed(1)} L${(t.x - t.h * 0.3).toFixed(1)} ${t.y.toFixed(1)} Z`} fill={t.c} />
      ))}

      {/* the spur, the path up it, and the stone at the top */}
      <path d={fillDown(SPUR, H)} fill="#2A293E" />
      <path d={`M${SPUR.map(([x, y]) => `${x} ${y.toFixed(1)}`).join(' L')}`} fill="none" stroke="#6E6688" strokeWidth="1.4" opacity="0.6" />
      {SPUR_TREES.map(([x, y, h], i) => (
        <path key={`sp${i}`} d={`M${x} ${y - h} L${x + h * 0.32} ${y} L${x - h * 0.32} ${y} Z`} fill="#22223A" />
      ))}
      <path d={PATH} fill="none" stroke="#1E1D2E" strokeWidth="5" strokeLinecap="round" />
      <path d={PATH} fill="none" stroke="#8D86A6" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      {/* the cairn at the top of the ridge, with its flags */}
      <g transform="translate(826 344)">
        <ellipse cx="0" cy="0" rx="20" ry="4" fill="#4E4A60" />
        <path d="M-18 0 Q-18 -9 -8 -10 Q2 -11 4 -3 L16 -3 Q19 0 16 1 Z" fill="#6E6980" />
        <path d="M-11 -9 Q-12 -17 -3 -18 Q6 -18 6 -10 Z" fill="#7B768C" />
        <path d="M-4 -17 Q-4 -23 1 -23 Q5 -22 4 -17 Z" fill="#878298" />
        <path d="M1 -22 L1 -70" stroke="#3A3446" strokeWidth="1.8" />
        <path d="M1 -69 Q16 -71 28 -64 Q16 -62 1 -58 Z" fill="#A83A32" />
        <path d="M1 -58 Q14 -59 25 -53 Q14 -51 1 -48 Z" fill="#E4DCCB" />
        <path d="M-1 -66 L-24 -40" stroke="#3A3446" strokeWidth="1" />
        {[0.2, 0.42, 0.64, 0.86].map((t, i) => (
          <path key={`pf${i}`} d={`M${(-1 - 23 * t).toFixed(1)} ${(-66 + 26 * t).toFixed(1)} l-3 7 l6 0 Z`} fill={['#C9483E', '#E4DCCB', '#D8A23E', '#C9483E'][i]} />
        ))}
      </g>
      {/* and the mist that comes down from the mountain across, toward him */}
      <g filter="url(#pv-blur-l)" opacity="0.6">
        {REACH.map((p, i) => <circle key={`re${i}`} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} fill="#4E4A72" />)}
      </g>
      <g filter="url(#pv-blur-l)" opacity="0.16">
        {REACH.map((p, i) => <circle key={`rl${i}`} cx={(p.x - p.r * 0.2).toFixed(1)} cy={(p.y - p.r * 0.3).toFixed(1)} r={(p.r * 0.55).toFixed(1)} fill="#8A86B2" />)}
      </g>

      {/* the village terrace */}
      <path d={fillDown(TERRACE, H)} fill="#33314A" />
      {HOUSES.map(([x, y, sc], i) => (
        <g key={`h${i}`} transform={`translate(${x} ${y}) scale(${sc})`}>
          <rect x="-7" y="0" width="14" height="9" fill="#4D4A62" />
          <path d="M-9.5 0.5 L0 -6 L9.5 0.5 Z" fill="#2C2B3E" />
          <rect x="-2" y="3.5" width="4" height="5.5" fill="#1E1D2A" />
        </g>
      ))}

      {/* the house whose turn it was */}
      <g transform="translate(330 474)">
        {/* courtyard slabs */}
        <path d="M-20 0 L250 0 L280 26 L-30 26 Z" fill="#4A4762" />
        <path d="M30 0 L22 26 M90 0 L88 26 M150 0 L154 26 M210 0 L222 26 M-24 12 L266 12" stroke="#3D3A54" strokeWidth="1.2" />
        <circle cx="136" cy="-26" r="120" fill="url(#pv-lamp)" />
        {/* ground floor: stone and wood in bands */}
        <rect x="0" y="-80" width="200" height="80" fill="#6E6A78" />
        {[-74, -60, -46, -32, -18].map((y) => <rect key={`wb${y}`} x="0" y={y} width="200" height="4" fill="#4E3E34" />)}
        <path d="M8 -66 h22 M44 -66 h30 M88 -66 h20 M14 -52 h26 M58 -52 h24 M164 -52 h22 M6 -38 h18 M36 -38 h34 M168 -38 h24 M20 -24 h24 M60 -24 h18 M170 -24 h18 M30 -10 h28 M168 -10 h22" stroke="#7E7A88" strokeWidth="1.2" />
        {/* the doorway, lamp-lit, the father standing in it */}
        <rect x="118" y="-58" width="36" height="58" fill="#3A2C22" />
        <rect x="122" y="-54" width="28" height="54" fill="#F2B866" />
        <path d="M128 0 L129 -26 Q127 -34 131 -38 L141 -38 Q145 -34 143 -26 L144 0 Z" fill="#2A1F1A" />
        <circle cx="136" cy="-44" r="5.6" fill="#2A1F1A" />
        <path d="M142 -30 Q148 -28 149 -24" fill="none" stroke="#2A1F1A" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="150" cy="-22" rx="3" ry="1.4" fill="#C98A3A" />
        <path d="M150 -23 Q148.6 -27 150 -30 Q151.4 -27 150 -23 Z" fill="#FFE2A0" />
        {/* upper floor: the wooden tibari */}
        <rect x="-6" y="-142" width="212" height="62" fill="#5A4536" />
        <rect x="-10" y="-102" width="220" height="5" fill="#3E2F25" />
        {Array.from({ length: 22 }, (_, i) => (
          <rect key={`bl${i}`} x={-6 + i * 10} y="-97" width="2.4" height="15" fill="#3E2F25" />
        ))}
        <rect x="-10" y="-84" width="220" height="4" fill="#3E2F25" />
        {[14, 62, 110, 158].map((x) => (
          <path key={`ar${x}`} d={`M${x} -104 L${x} -124 Q${x + 16} -138 ${x + 32} -124 L${x + 32} -104 Z`} fill="#2C221C" />
        ))}
        <path d="M110 -104 L110 -124 Q126 -138 142 -124 L142 -104 Z" fill="#C98E4E" opacity="0.55" />
        {/* the slate roof */}
        <path d="M-18 -140 L28 -178 L172 -178 L218 -140 Z" fill="#525868" />
        {[-170, -162, -154, -146].map((y, i) => (
          <path key={`sl${y}`} d={`M${18 - i * 10} ${y} L${182 + i * 10} ${y}`} stroke="#646A7A" strokeWidth="1.3" />
        ))}
        <path d="M26 -179 L174 -179" stroke="#3E4352" strokeWidth="3" />
        <path d="M150 -180 Q156 -196 148 -212 Q142 -226 152 -240" fill="none" stroke="#8A84A0" strokeWidth="5" strokeLinecap="round" opacity="0.25" />
      </g>

      {/* the son, the one who was to be given, his hand on his mother */}
      <g transform="translate(494 498) scale(0.86)">
        <path d="M-6 0 L-5 -30 L0 -30 L-1 0 Z" fill="#3C3A48" />
        <path d="M2 0 L1 -30 L6 -30 L7 0 Z" fill="#45434F" />
        <ellipse cx="-2" cy="0.4" rx="4.6" ry="1.8" fill="#1E1A18" />
        <ellipse cx="5.6" cy="0.4" rx="4.6" ry="1.8" fill="#1E1A18" />
        <path d="M-9 -28 L-7 -62 Q1 -66 9 -62 L11 -28 Q1 -25 -9 -28 Z" fill="#7A5A3E" />
        <path d="M-4 -46 h12" stroke="#5E432E" strokeWidth="2" />
        <rect x="-2" y="-70" width="5.6" height="8" fill={SON_SKIN} />
        <circle cx="1" cy="-76" r="8.4" fill={SON_SKIN} />
        <path d="M-8 -74 Q-9.4 -84 0 -85.4 Q8 -85.6 9.6 -79 Q3 -81 -3 -80 Q-6 -78 -5.6 -72 Z" fill="#231A16" />
        <circle cx="5.4" cy="-77" r="0.95" fill="#1E1612" />
        <path d="M4 -71.6 q2 0.6 3.6 -0.2" fill="none" stroke="#7A4A36" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M6 -58 Q16 -54 22 -50" fill="none" stroke="#7A5A3E" strokeWidth="5" strokeLinecap="round" />
        <circle cx="23.6" cy="-49.4" r="2.6" fill={SON_SKIN} />
      </g>

      {/* the mother, kneeling, bent over, her face in her hands */}
      <g transform="translate(530 498) scale(0.86)">
        {/* her skirt, spread on the stones as she kneels */}
        <path d="M-24 0 Q-26 -14 -14 -22 L8 -24 Q18 -14 20 0 Z" fill="#3B4766" />
        <path d="M-24 -1 Q-2 3 20 -1" fill="none" stroke="#B57A3E" strokeWidth="2.2" />
        {/* her back, curved forward */}
        <path d="M-16 -20 Q-20 -40 -6 -52 Q6 -60 16 -50 Q20 -38 12 -22 Z" fill="#7A2E34" />
        {/* the scarf over her head, falling down her back */}
        <path d="M-2 -54 Q-16 -46 -18 -28 L-12 -26 Q-10 -42 2 -50 Z" fill="#2F5A4A" />
        {/* her bowed head, in her hands */}
        <circle cx="18" cy="-44" r="8.4" fill={MOTHER_SKIN} />
        <path d="M8 -50 Q12 -56 20 -54 Q27 -51 26.6 -44 Q22 -50 16 -50 Q12 -48 10 -44 Z" fill="#2F5A4A" />
        <path d="M8 -50 Q9 -56 16 -56 Q24 -55 27 -48" fill="none" stroke="#2F5A4A" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M4 -34 Q16 -32 22 -38" fill="none" stroke="#7A2E34" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="23" cy="-40" rx="4.4" ry="3.4" fill={MOTHER_SKIN} />
        <ellipse cx="25" cy="-45" rx="3.6" ry="3" fill={MOTHER_SKIN} />
      </g>

      {/* the Brahmin from Gundiyat, going up in the boy's place */}
      <g transform="translate(768 377) scale(0.8)">
        <path d="M-12 -108 Q0 -114 11 -108 L6 -96 Q-4 -90 -12 -82 Q-22 -74 -30 -70 Q-22 -86 -15 -98 Z" fill="#A0642E" />
        <path d="M-2 -54 L-14 -2" stroke={BRAHMIN_SKIN} strokeWidth="5" strokeLinecap="round" />
        <path d="M4 -54 L14 -2" stroke={BRAHMIN_SKIN} strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="-15" cy="0" rx="5.6" ry="2" fill="#2A1E16" />
        <ellipse cx="17" cy="0" rx="5.6" ry="2" fill="#2A1E16" />
        <path d="M-12 -62 L14 -62 L18 -28 Q10 -22 3 -27 Q-4 -22 -15 -28 Z" fill="#DCD4C4" />
        <path d="M2 -60 L3 -28 M9 -58 L13 -30" stroke="#B9B0A0" strokeWidth="1.1" />
        <path d="M-8 -102 Q-18 -90 -20 -76" fill="none" stroke="#E2DACB" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M-27 -74 Q-29 -63 -21 -61 Q-13 -63 -16 -74 Q-21 -77 -27 -74 Z" fill="#8E2A2A" />
        <path d="M-24.4 -74.4 l3 -3 l3 3" fill="none" stroke="#D9B25A" strokeWidth="1" />
        <path d="M-14 -58 L-12 -108 Q0 -114 13 -108 L16 -58 Q1 -54 -14 -58 Z" fill="#E6DFD2" />
        <path d="M2 -110 L3 -86" stroke="#BDB4A4" strokeWidth="1.2" />
        <rect x="-3" y="-122" width="7" height="12" fill={BRAHMIN_SKIN} />
        <circle cx="1" cy="-129" r="10.5" fill={BRAHMIN_SKIN} />
        <path d="M10.6 -131 q3 2.4 0.3 4.4 Z" fill={BRAHMIN_SKIN} />
        <path d="M-10.4 -128 Q-11 -139.6 0 -140 Q8 -140 10.4 -134 Q4 -136.6 -2 -135 Q-6 -133 -6.4 -126 Z" fill="#231A16" />
        <circle cx="-9.4" cy="-137.6" r="3.6" fill="#231A16" />
        <circle cx="-4.4" cy="-127.5" r="2.1" fill="#A8774F" />
        <path d="M7.4 -137.8 L7.6 -132.6" stroke="#B42A24" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="6.8" cy="-131.4" r="1.1" fill="#1E1612" />
        <path d="M4.6 -124.6 q3.4 1.6 6.6 0 L10.6 -120 Q7 -116.4 3.6 -119 Z" fill="#3A2C26" />
        {/* his staff, planted on the path ahead */}
        <path d="M27 -134 L33 0" stroke="#5E4630" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M8 -104 Q22 -96 26 -86" fill="none" stroke="#E6DFD2" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="27.6" cy="-84" r="3.6" fill={BRAHMIN_SKIN} />
      </g>

      <rect width={W} height={H} fill="url(#pv-vignette)" />
    </svg>
  );
}
