import type { ComponentType } from 'react';
import { fillDown, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';
import { Dhol, GOLD, GOLD_LIGHT, GOLD_PALE, GOLD_SHADE, Ghost, Glint, House, Karnal, Nagara, Palanquin, Person, POSES, Ransingha, Sack, SILVER, SILVER_SHADE, Shuppa, ribbon } from './pieces';

/**
 * The pictures for the story of Karn Maharaj and Chalda Mahasu, one per part
 * that has no photograph. The gods are never drawn, only their palanquins.
 *
 * Portrait pictures are 520 × 640; "into gold" is a wide 1200 × 560.
 * Gradient ids carry a prefix per picture, since they share one page.
 */

type ArtProps = { className?: string };

/* ---------- III. The drums ---------- */

const D_FAR = ridge([[0, 214], [60, 184], [130, 200], [200, 150], [270, 132], [340, 168], [420, 140], [520, 176]], 10, 5, 3302);
const D_HILL = ridge([[0, 352], [90, 338], [180, 314], [260, 284], [340, 256], [420, 236], [520, 224]], 10, 4, 3303);
const D_HOUSES: [number, number, number, number][] = [
  [292, 0, 54, 38], [346, 0, 58, 42], [402, 0, 54, 40], [458, 0, 60, 44], [514, 0, 54, 40],
  [238, 50, 58, 40], [296, 50, 54, 38], [354, 50, 60, 44], [414, 50, 56, 40], [472, 50, 58, 42],
  [190, 98, 54, 38], [248, 100, 60, 42], [308, 100, 54, 38],
];

function DrumsArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 520 640" role="img" aria-label="Morning at Aura (Devjani), the village of wooden houses climbing the hill behind. On a cloth in the courtyard lie Chalda Mahasu’s drums of gold and his horns, and pale ghosts with hollow eyes lie over them and curl out of them, holding them down. One drummer leans back with all his weight on a drum’s strap; another, down on one knee, tries to lift a drum. Neither will move.">
      <defs>
        <linearGradient id="kd-sky" x1="0" y1="0" x2="0" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A6AEB8" />
          <stop offset="0.6" stopColor="#D9D3C4" />
          <stop offset="1" stopColor="#ECE3CF" />
        </linearGradient>
      </defs>
      <rect width="520" height="640" fill="url(#kd-sky)" />
      <circle cx="96" cy="150" r="26" fill="#F8F3E6" />
      <path d={fillDown(D_FAR, 640)} fill="#959DA6" />
      <path d={fillDown(D_HILL, 640)} fill="#69717A" />
      <path d={trees(D_HILL, 330, 520, 13, 20, 38, 3305)} fill="#474E57" />
      {D_HOUSES.map(([x, dy, w, h], i) => (
        <House key={i} x={x} y={yAt(D_HILL, x) + 44 + dy} w={w} h={h} wall={i % 3 ? '#857B6E' : '#958B7D'} />
      ))}

      {/* the terrace wall, and the courtyard */}
      <rect x="0" y="420" width="520" height="24" fill="#5E5A54" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 40 + (i % 2) * 14} 420 v24`} stroke="#4C4843" strokeWidth="1.4" />)}
      <rect x="0" y="444" width="520" height="196" fill="#A69F93" />
      {[480, 530, 590].map((y) => <path key={y} d={`M0 ${y} H520`} stroke="#958E82" strokeWidth="1.2" />)}
      {[[70, 444, 480], [210, 480, 530], [350, 444, 480], [450, 530, 590], [120, 590, 640], [330, 590, 640]].map(([x, a, b]) => (
        <path key={`${x}${a}`} d={`M${x} ${a} V${b}`} stroke="#958E82" strokeWidth="1.2" />
      ))}

      {/* the cloth, and the drums and horns on it */}
      <path d="M30 556 Q46 488 270 490 Q494 492 508 562 Q494 624 270 626 Q46 626 30 556 Z" fill="#5B3734" />
      <Karnal x={58} y={606} s={1.12} a={-4} />
      <Ransingha x={330} y={500} s={0.9} a={4} />
      <Dhol x={196} y={532} s={1.28} a={-6} />
      <Dhol x={382} y={578} s={1.12} a={8} />

      {/* the ghosts in them, lying over them and curling out of them */}
      <Ghost x={262} y={536} s={1.02} a={-24} />
      <Ghost x={180} y={492} s={0.84} a={-78} />
      <Ghost x={442} y={584} s={0.96} a={18} />
      <Ghost x={338} y={540} s={0.74} a={-64} flip />
      <Ghost x={476} y={498} s={0.6} a={10} o={0.6} />
      <g fill="none" stroke="#F4F1EA" strokeLinecap="round" opacity="0.55">
        <path d="M126 512 Q196 462 266 510" strokeWidth="4" />
        <path d="M318 574 Q382 528 446 578" strokeWidth="4" />
      </g>

      {/* the drummers: one leaning back on the strap, one trying to lift */}
      <path d="M86 474 Q110 488 128 506" fill="none" stroke="#2C2218" strokeWidth="3.4" />
      <Person pose={POSES.pull} x={70} y={556} s={1.08} />
      <Person pose={POSES.lift} x={484} y={628} s={1.08} flip />
    </svg>
  );
}

/* ---------- IV. Gold and silver ---------- */

const W_STARS = (() => {
  const r = seeded(3401);
  return Array.from({ length: 34 }, () => ({ x: r() * 520, y: r() * 150, r: 0.4 + r() * 0.9, o: 0.25 + r() * 0.45 }));
})();
const W_MTN = ridge([[0, 250], [80, 214], [150, 236], [240, 196], [330, 224], [420, 190], [520, 218]], 10, 5, 3403);
const W_DIAMONDS: [number, number, number][] = [[200, 198, 6], [248, 176, 5], [300, 204, 7], [170, 236, 5], [336, 240, 6], [120, 264, 5], [392, 262, 5], [262, 240, 8], [226, 270, 5], [430, 282, 4], [90, 284, 4]];
const W_COINS = (() => {
  const r = seeded(3405);
  const out: { x: number; y: number; r: number; c: string }[] = [];
  for (let i = 0; i < 70; i++) {
    const t = r();
    const x = 290 + (r() - 0.5) * 150 * (1 - t * 0.7);
    const y = 586 - t * 52 + r() * 6;
    out.push({ x, y, r: 5 + r() * 3.5, c: r() > 0.4 ? GOLD : GOLD_LIGHT });
  }
  return out.sort((a, b) => a.y - b.y);
})();

function Lota({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-8 -34 L8 -34 L6 -26 Q22 -20 20 -6 Q18 4 0 4 Q-18 4 -20 -6 Q-22 -20 -6 -26 Z" fill={SILVER} />
      <path d="M-12 -18 Q-14 -8 -8 -2" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="0" cy="-34" rx="10" ry="2.6" fill={SILVER_SHADE} />
    </g>
  );
}

function WealthArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 520 640" role="img" aria-label="Chalda Mahasu’s camp at dusk: a great tent with a scalloped edge, hung with pearls and set with diamonds, and inside it his silver palanquin under a golden umbrella, between two lamps. Before it, on a carpet, lie drums of gold and of silver, kettle drums, long horns, silver vessels and a heap of gold.">
      <defs>
        <linearGradient id="kw-sky" x1="0" y1="0" x2="0" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1C2231" />
          <stop offset="1" stopColor="#434A5E" />
        </linearGradient>
        <radialGradient id="kw-lamp">
          <stop offset="0" stopColor="#FFCF74" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFCF74" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="520" height="640" fill="url(#kw-sky)" />
      {W_STARS.map((s, i) => <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#E8E4D6" opacity={s.o.toFixed(2)} />)}
      <path d={fillDown(W_MTN, 640)} fill="#262C3A" />

      {/* the tent */}
      <path d="M80 318 V470 M440 318 V470" stroke="#8C8476" strokeWidth="7" />
      <rect x="84" y="316" width="352" height="154" fill="#1F1E24" />
      <path d="M52 296 Q150 206 260 148 Q370 206 468 296 Z" fill="#DCD5C6" />
      {Array.from({ length: 9 }, (_, i) => 52 + i * 52).map((x) => <path key={x} d={`M260 150 L${x} 296`} stroke="#C1B8A5" strokeWidth="7" />)}
      <path d="M52 296 Q150 206 260 148 Q370 206 468 296" fill="none" stroke="#EEE8DB" strokeWidth="3" />
      {W_DIAMONDS.map(([x, y, r]) => <Glint key={`${x}${y}`} x={x} y={y} r={r} fill="#FFFFFF" />)}
      {/* the scalloped valance, a pearl at every point, and a string of pearls above */}
      <path d={`M52 294 ${Array.from({ length: 13 }, (_, i) => `Q${(52 + i * 32 + 16).toFixed(0)} 330 ${(52 + (i + 1) * 32).toFixed(0)} 294`).join(' ')} L468 294 Z`} fill="#CFC7B6" />
      {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={52 + i * 32 + 16} cy="314" r="3.6" fill="#FFFFFF" />)}
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={58 + i * 12} cy="298" r="2" fill="#FFFFFF" opacity="0.9" />)}
      <path d="M260 148 V120" stroke={GOLD_SHADE} strokeWidth="3" />
      <path d="M260 122 L292 130 L260 138 Z" fill="#B23A3E" />
      <circle cx="260" cy="146" r="6" fill={GOLD_LIGHT} />

      {/* inside: the palanquin between two lamps */}
      {[150, 370].map((x) => (
        <g key={x}>
          <circle cx={x} cy="448" r="34" fill="url(#kw-lamp)" />
          <path d={`M${x - 9} 456 Q${x} 466 ${x + 9} 456 Z`} fill={GOLD_SHADE} />
          <path d={`M${x} 456 Q${x - 4} 448 ${x} 438 Q${x + 4} 448 ${x} 456 Z`} fill={GOLD_PALE} />
        </g>
      ))}
      <Palanquin x={260} y={458} s={1.25} />

      {/* the carpet, and the riches on it */}
      <rect x="0" y="470" width="520" height="170" fill="#3E3431" />
      <path d="M0 482 H520 M0 628 H520" stroke="#5A4A44" strokeWidth="3" />
      <Karnal x={196} y={622} s={1.0} a={-12} />
      <Dhol x={112} y={600} s={0.92} a={5} body={SILVER} light="#FFFFFF" />
      <Dhol x={120} y={530} s={0.86} a={-6} />
      <Nagara x={408} y={516} s={0.9} />
      <Nagara x={462} y={540} s={0.78} />
      <Lota x={398} y={610} s={1.1} />
      <Lota x={446} y={618} s={0.9} />
      {W_COINS.map((c, i) => <circle key={i} cx={c.x.toFixed(1)} cy={c.y.toFixed(1)} r={c.r.toFixed(1)} fill={c.c} stroke={GOLD_SHADE} strokeWidth="0.8" />)}
      <Glint x={276} y={548} r={9} />
      <Glint x={318} y={566} r={6} />
      <Glint x={420} y={506} r={7} />
      <Glint x={150} y={512} r={6} />
    </svg>
  );
}

/* ---------- V. The sand ---------- */

const S_FAR = ridge([[0, 196], [80, 172], [160, 190], [250, 150], [340, 176], [430, 156], [520, 170]], 10, 5, 3503);
const S_MID = ridge([[0, 262], [110, 248], [220, 262], [330, 240], [440, 256], [520, 246]], 10, 4, 3504);
const S_SLOPE = ridge([[150, 640], [210, 560], [270, 486], [330, 420], [390, 360], [450, 314], [520, 288]], 10, 4, 3505);
const S_PATH: Pt[] = [[236, 596], [352, 548], [282, 500], [394, 454], [336, 414], [430, 376], [392, 340], [478, 312]];
function onPath(t: number): { p: Pt; dir: number } {
  const seg = S_PATH.length - 1;
  const k = Math.min(seg - 1, Math.floor(t * seg));
  const u = t * seg - k;
  const a = S_PATH[k];
  const b = S_PATH[k + 1];
  return { p: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], dir: Math.sign(b[0] - a[0]) };
}
const S_CLIMBERS = [0.2, 0.36, 0.52, 0.68, 0.84].map((t, i) => ({ ...onPath(t), s: 0.56 - i * 0.065 }));

/** A khund climbing with a sack of sand on his back */
function Carrier({ x, y, s, flip = false }: { x: number; y: number; s: number; flip?: boolean }) {
  const k = flip ? -1 : 1;
  return (
    <g>
      <Person pose={POSES.climb} x={x} y={y} s={s} flip={flip} fill="#14171D" />
      <Sack x={x - k * 8 * s} y={y - 82 * s} s={s * 1.15} a={k * -24} />
      <path d={`M${x + k * 10 * s} ${y - 100 * s} Q${x + k * 2 * s} ${y - 114 * s} ${x - k * 9 * s} ${y - 104 * s}`} fill="none" stroke="#5C564C" strokeWidth={2.4 * s} />
    </g>
  );
}

function SandArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 520 640" role="img" aria-label="Dawn on the Tons at Mana Tok. On the sandy bank a man bends to fill a sack beside a heap of river sand, two men set off with sacks of sand on their backs, and a line of others climbs the zigzag path up the hillside, each bent under his sack.">
      <defs>
        <linearGradient id="ks-sky" x1="0" y1="0" x2="0" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#97A1AD" />
          <stop offset="1" stopColor="#E2DACA" />
        </linearGradient>
      </defs>
      <rect width="520" height="640" fill="url(#ks-sky)" />
      <circle cx="104" cy="176" r="18" fill={GOLD_PALE} />
      <path d={fillDown(S_FAR, 640)} fill="#8E969F" />
      <path d={fillDown(S_MID, 640)} fill="#79818A" />
      <path d={trees(S_MID, 0, 160, 12, 16, 30, 3506)} fill="#646C75" />

      {/* the far bank, the river, and the near bank of sand */}
      <path d="M0 330 Q200 344 520 332 L520 640 L0 640 Z" fill="#5E666E" />
      <path d="M0 392 Q180 420 300 470 Q380 504 420 640 L0 640 Z" fill="#8A97A6" />
      {[[0, 420, 240, 470], [0, 452, 210, 506], [0, 488, 180, 548], [0, 530, 150, 600]].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1} Q${(x2 * 0.55).toFixed(0)} ${(y1 + (y2 - y1) * 0.3).toFixed(0)} ${x2} ${y2}`} fill="none" stroke="#B4C0CC" strokeWidth="1.4" opacity="0.7" />
      ))}
      <path d="M0 560 Q90 548 170 576 Q240 600 300 640 L0 640 Z" fill="#C4BCAB" />

      {/* the hillside up to Aura, and the path */}
      <path d={fillDown(S_SLOPE, 640)} fill="#4E555E" />
      <path d={trees(S_SLOPE, 400, 520, 12, 16, 30, 3507)} fill="#3B4149" />
      <path d={`M${S_PATH.map(([x, y]) => `${x} ${y}`).join(' L')}`} fill="none" stroke="#9AA2AC" strokeWidth="2.4" strokeDasharray="3 5" />

      {/* the heap of sand, and a man filling a sack */}
      <path d="M74 608 Q118 552 166 606 Z" fill="#D6CFBF" />
      <path d="M86 604 Q118 564 152 600" fill="none" stroke="#E6E0D2" strokeWidth="2.4" />
      <Sack x={58} y={602} s={1.1} a={-8} />
      <Person pose={POSES.lift} x={36} y={632} s={0.62} flip fill="#14171D" />

      {/* the khunds, carrying the sand up */}
      {[...S_CLIMBERS].reverse().map(({ p, dir, s }, i) => <Carrier key={i} x={p[0]} y={p[1]} s={s} flip={dir < 0} />)}
      <Carrier x={214} y={636} s={0.96} />
      <Carrier x={168} y={632} s={0.9} />
    </svg>
  );
}

/* ---------- VI. Into gold (wide) ---------- */

const G_FAR = ridge([[0, 190], [120, 168], [240, 186], [360, 150], [480, 176], [600, 156], [720, 180], [840, 150], [960, 172], [1080, 152], [1200, 170]], 12, 5, 3601);
const G_LEFT = ridge([[0, 236], [120, 262], [240, 300], [340, 340], [420, 372], [480, 392]], 10, 4, 3603);
const G_RIGHT = ridge([[700, 400], [780, 360], [880, 316], [980, 276], [1080, 244], [1200, 226]], 10, 4, 3605);
const G_HOUSES: [number, number, number, number][] = [
  [840, 30, 50, 34], [894, 26, 56, 40], [950, 22, 50, 36], [1004, 18, 58, 40], [1060, 16, 52, 38], [1116, 14, 56, 40], [1170, 12, 50, 36],
  [800, 66, 52, 36], [856, 66, 56, 38], [912, 62, 50, 34], [968, 60, 56, 40], [1024, 56, 50, 36], [1080, 54, 56, 38], [1136, 52, 52, 36],
];
const G_CROWD_L: [number, number, keyof typeof POSES, number][] = [
  [52, 446, 'stand', 0.4], [80, 450, 'stand', 0.43], [104, 444, 'wonder', 0.41], [138, 452, 'stand', 0.45], [160, 446, 'stand', 0.4], [192, 454, 'wonder', 0.46], [70, 470, 'stand', 0.5], [124, 476, 'stand', 0.52], [176, 472, 'wonder', 0.5],
];
const G_CROWD_R: [number, number, keyof typeof POSES, number][] = [
  [1150, 446, 'stand', 0.4], [1122, 450, 'stand', 0.43], [1098, 444, 'wonder', 0.41], [1064, 452, 'stand', 0.45], [1040, 446, 'stand', 0.4], [1008, 454, 'wonder', 0.46], [1132, 470, 'stand', 0.5], [1078, 476, 'wonder', 0.52], [1026, 472, 'stand', 0.5],
];
const G_HEAP = (() => {
  const r = seeded(3607);
  const out: { x: number; y: number; r: number; c: string }[] = [];
  for (let i = 0; i < 130; i++) {
    const t = r();
    out.push({ x: 600 + (r() - 0.5) * 230 * (1 - t * 0.75), y: 506 - t * 54 + r() * 6, r: 5 + r() * 4, c: r() > 0.45 ? GOLD : GOLD_LIGHT });
  }
  return out.sort((a, b) => a.y - b.y);
})();
const G_FALL = (() => {
  const r = seeded(3609);
  return Array.from({ length: 70 }, () => {
    const y = 396 + r() * 74;
    const k = (y - 396) / 74;
    return { x: 600 + (r() - 0.5) * (18 + k * 70), y, r: 1.4 + r() * 2.2 + k * 1.6, gold: r() < k * 1.2 };
  });
})();
const G_RAYS = Array.from({ length: 18 }, (_, i) => (i / 18) * Math.PI * 2 + 0.1);

function WinnowArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The meadow below Aura (Devjani), with the village on the hill behind and the people of both sides watching. Two men hold shuppas high, one on each side, and winnow the river sand; as it falls, it turns to gold, and a great heap of gold grows below them, shining so that light runs out across the whole valley. To one side lie Chalda Mahasu’s riches on a cloth: drums of gold and silver, vessels, and gold.">
      <defs>
        <linearGradient id="kg-sky" x1="0" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#B6BDC6" />
          <stop offset="1" stopColor="#ECE4D1" />
        </linearGradient>
        <radialGradient id="kg-shine" cx="600" cy="470" r="560" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFD970" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#F2C45A" stopOpacity="0.32" />
          <stop offset="1" stopColor="#F2C45A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kg-stream" x1="0" y1="400" x2="0" y2="468" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A39886" />
          <stop offset="0.45" stopColor="#C9B27A" />
          <stop offset="1" stopColor={GOLD_LIGHT} />
        </linearGradient>
      </defs>
      <rect width="1200" height="560" fill="url(#kg-sky)" />
      <path d={fillDown(G_FAR, 560)} fill="#9EA6AF" />
      <path d={fillDown(G_LEFT, 560)} fill="#6F7780" />
      <path d={trees(G_LEFT, 0, 420, 13, 20, 40, 3611)} fill="#4D545D" />
      <path d={fillDown(G_RIGHT, 560)} fill="#6F7780" />
      <path d={trees(G_RIGHT, 1000, 1200, 13, 18, 34, 3613)} fill="#4D545D" />
      {G_HOUSES.map(([x, dy, w, h], i) => <House key={i} x={x} y={yAt(G_RIGHT, x) + dy + 24} w={w} h={h} wall={i % 3 ? '#857B6E' : '#958B7D'} />)}

      {/* the meadow */}
      <path d="M0 420 Q600 400 1200 420 L1200 560 L0 560 Z" fill="#A49E91" />

      {/* the light from the gold, across everything */}
      <g opacity="0.9">
        {G_RAYS.map((a, i) => {
          const w = 0.035;
          const R = 900;
          return <path key={i} d={`M600 470 L${(600 + Math.cos(a - w) * R).toFixed(0)} ${(470 + Math.sin(a - w) * R).toFixed(0)} L${(600 + Math.cos(a + w) * R).toFixed(0)} ${(470 + Math.sin(a + w) * R).toFixed(0)} Z`} fill={GOLD_PALE} opacity="0.22" />;
        })}
      </g>
      <rect width="1200" height="560" fill="url(#kg-shine)" />

      {/* the people of both sides, watching */}
      {G_CROWD_L.map(([x, y, p, k], i) => <Person key={i} pose={POSES[p]} x={x} y={y} s={k} fill={k > 0.48 ? '#22252B' : '#33363C'} />)}
      {G_CROWD_R.map(([x, y, p, k], i) => <Person key={i} pose={POSES[p]} x={x} y={y} s={k} flip fill={k > 0.48 ? '#22252B' : '#33363C'} />)}

      {/* Chalda Mahasu's riches, laid out on a cloth */}
      <path d="M250 500 Q262 470 360 470 Q458 470 470 500 Q458 524 360 524 Q262 524 250 500 Z" fill="#5B3734" />
      <Dhol x={300} y={488} s={0.48} a={-4} />
      <Dhol x={420} y={496} s={0.44} a={6} body={SILVER} light="#FFFFFF" />
      <Nagara x={364} y={478} s={0.5} />
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={334 + (i % 8) * 7 + (i > 7 ? 3 : 0)} cy={i > 7 ? 504 : 510} r="4" fill={i % 3 ? GOLD : GOLD_LIGHT} />)}

      {/* the two winnowers, a shuppa held high on either side */}
      <Person pose={POSES.tip} x={500} y={504} s={1.16} fill="#1B1E24" />
      <Person pose={POSES.tip} x={700} y={504} s={1.16} flip fill="#1B1E24" />
      <Shuppa x={562} y={384} s={0.92} a={34} />
      <g transform="translate(638 384) scale(-1 1)">
        <Shuppa x={0} y={0} s={0.92} a={34} />
      </g>

      {/* the sand, falling, and turning to gold */}
      <path d={ribbon([584, 402], [594, 430], [597, 466], 10, 0, 22)} fill="url(#kg-stream)" />
      <path d={ribbon([616, 402], [606, 430], [603, 466], 10, 0, 22)} fill="url(#kg-stream)" />
      {G_FALL.map((p, i) => <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} fill={p.gold ? GOLD_LIGHT : '#A39886'} />)}

      {/* the heap of gold */}
      <path d="M470 512 Q540 452 600 446 Q660 452 730 512 Z" fill={GOLD} />
      {G_HEAP.map((c, i) => <circle key={i} cx={c.x.toFixed(1)} cy={c.y.toFixed(1)} r={c.r.toFixed(1)} fill={c.c} stroke={GOLD_SHADE} strokeWidth="0.8" />)}
      <Glint x={584} y={462} r={14} />
      <Glint x={640} y={480} r={9} />
      <Glint x={530} y={494} r={8} />
      <Glint x={676} y={500} r={7} />
      <Glint x={606} y={420} r={6} />
    </svg>
  );
}

/* ---------- VII. Daan ---------- */

const K_FAR = ridge([[0, 232], [100, 214], [200, 228], [300, 198], [400, 218], [520, 204]], 10, 4, 3701);
const K_ACROSS = ridge([[0, 330], [90, 314], [180, 296], [270, 276], [360, 262], [440, 254], [520, 258]], 10, 4, 3703);
const K_NEAR = ridge([[0, 574], [80, 568], [160, 564], [240, 562], [320, 558], [400, 554], [470, 548], [520, 546]], 10, 2, 3705);
const K_HOUSES: [number, number, number, number, boolean][] = [
  [276, 30, 40, 28, true], [318, 26, 44, 30, false], [360, 24, 40, 28, true], [402, 22, 44, 30, false], [444, 24, 40, 28, true], [486, 26, 42, 28, false],
  [296, 60, 44, 30, false], [340, 58, 40, 28, true], [384, 56, 44, 30, false], [428, 54, 40, 28, false], [470, 56, 42, 30, true],
];

function GiftArt({ className }: ArtProps) {
  const y = (x: number) => yAt(K_NEAR, x) + 2;
  const S = 0.76;
  return (
    <svg className={className} viewBox="0 0 520 640" role="img" aria-label="Morning. Across the valley, on the far hillside, the houses of Kharsadi catch the first sun. Along the near ridge, Chalda Mahasu’s procession goes toward it: a man with a tall banner, two drummers, the palanquin of silver under its golden umbrella on the shoulders of its bearers, and people walking behind.">
      <defs>
        <linearGradient id="kk-sky" x1="0" y1="0" x2="0" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#BCC3CB" />
          <stop offset="1" stopColor="#EFE8D8" />
        </linearGradient>
        <radialGradient id="kk-sun">
          <stop offset="0" stopColor="#FFE08A" stopOpacity="0.85" />
          <stop offset="0.4" stopColor="#FFE08A" stopOpacity="0.3" />
          <stop offset="1" stopColor="#FFE08A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kk-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9E4D8" stopOpacity="0" />
          <stop offset="0.5" stopColor="#E9E4D8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#E9E4D8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="520" height="640" fill="url(#kk-sky)" />
      <circle cx="410" cy="168" r="96" fill="url(#kk-sun)" />
      <circle cx="410" cy="168" r="24" fill={GOLD_PALE} />
      <path d={fillDown(K_FAR, 640)} fill="#A3AAB2" />
      <path d={fillDown(K_ACROSS, 640)} fill="#7C848D" />
      <path d={trees(K_ACROSS, 0, 240, 12, 16, 30, 3707)} fill="#5E666F" />
      {K_HOUSES.map(([x, dy, w, h, lit], i) => {
        const base = yAt(K_ACROSS, x) + dy;
        return (
          <g key={i}>
            <House x={x} y={base} w={w} h={h} wall="#8E8578" roof="#4A4F56" lit={lit ? GOLD_LIGHT : undefined} />
            {lit ? <path d={`M${x + w / 2 - w * 0.18} ${base - h - 12} L${x + w / 2 + 8} ${base - h + 1}`} stroke={GOLD_LIGHT} strokeWidth="2.6" /> : null}
          </g>
        );
      })}
      <rect x="0" y="392" width="520" height="170" fill="url(#kk-mist)" />

      {/* the near ridge, terraced, and the procession along its top */}
      <path d={fillDown(K_NEAR, 640)} fill="#3A3F47" />
      {[592, 612, 630].map((ty) => <path key={ty} d={`M0 ${ty} Q260 ${ty - 10} 520 ${ty - 16}`} fill="none" stroke="#4C525B" strokeWidth="2" />)}
      <Person pose={POSES.stand} x={26} y={y(26)} s={S * 0.9} fill="#1A1D23" />
      <Person pose={POSES.stand} x={62} y={y(62)} s={S * 0.95} fill="#1A1D23" />
      {/* the palanquin, its pole on its bearers' shoulders */}
      <Person pose={POSES.carry} x={132} y={y(132)} s={S * 0.94} fill="#2A2E35" />
      <Person pose={POSES.carry} x={242} y={y(242)} s={S * 0.94} fill="#2A2E35" />
      <path d={`M104 ${y(104) - 100 * S} L270 ${y(270) - 100 * S}`} stroke="#4A3A28" strokeWidth="5" strokeLinecap="round" />
      <Palanquin x={186} y={y(186) - 100 * S - 2} s={0.86} />
      <Person pose={POSES.carry} x={114} y={y(114)} s={S} fill="#1A1D23" />
      <Person pose={POSES.carry} x={224} y={y(224)} s={S} fill="#1A1D23" />
      {/* two drummers, and the banner ahead */}
      <Person pose={POSES.stand} x={312} y={y(312)} s={S} fill="#1A1D23" />
      <Dhol x={321} y={y(321) - 64 * S} s={0.32} a={8} />
      <Person pose={POSES.stand} x={362} y={y(362)} s={S} fill="#1A1D23" />
      <Dhol x={371} y={y(371) - 64 * S} s={0.32} a={8} />
      <Person pose={POSES.carry} x={428} y={y(428)} s={S} fill="#1A1D23" />
      <path d={`M${428 + 8} ${y(428) - 104 * S} L${428 + 2} ${y(428) - 300 * S}`} stroke="#1A1D23" strokeWidth="3.4" />
      <path d={`M${428 + 2} ${y(428) - 300 * S} L${428 + 60} ${y(428) - 284 * S} L${428 + 2} ${y(428) - 262 * S} Z`} fill="#B23A3E" />
      <circle cx={428 + 2} cy={y(428) - 302 * S} r="4" fill={GOLD_LIGHT} />
    </svg>
  );
}

/** The story of Karn Maharaj and Chalda Mahasu, picture by picture */
export const KARN_MAHARAJ_TALE_ART: Record<string, ComponentType<ArtProps>> = {
  drums: DrumsArt,
  wealth: WealthArt,
  sand: SandArt,
  winnow: WinnowArt,
  gift: GiftArt,
};

