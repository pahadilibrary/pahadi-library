import { fillDown, peakDetail, ridge, seeded, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Tenfa.
 * Late afternoon on Pabang, the summer pasture, in the dry mountains of upper
 * Kinnaur. The sun is low in the west and the shadows run long. Dawa Wazir,
 * his staff in one hand, holds out a bundle of flowers to his friend: purple
 * zangki and white pag, the tenfach he can send in place of food. The friend,
 * a kilta on his back, is about to take the path down to the village, where
 * the flat roofs are stacked with firewood and the fields are green. The
 * flock grazes around them, and zangki and pag grow in the near grass.
 */

const FAR: Pt[] = [[0, 232], [50, 206], [96, 222], [150, 176], [200, 210], [250, 188], [300, 214], [350, 170], [400, 200], [450, 158], [500, 196], [545, 172], [600, 204]];
const FAR_PEAKS = [1, 3, 5, 7, 9, 11].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.4));

/* the bare, scree-streaked mountains of upper Kinnaur */
const MID = ridge([[0, 262], [80, 244], [160, 262], [240, 238], [320, 256], [380, 270], [440, 262], [520, 278], [600, 270]], 10, 4, 601);
/* across the valley, and the valley floor with the village */
const ACROSS = ridge([[0, 318], [200, 312], [320, 304], [400, 294], [480, 302], [540, 296], [600, 306]], 10, 3, 603);
const FLOOR = ridge([[360, 352], [460, 344], [530, 350], [600, 346]], 10, 2, 605);

/* the pasture: high and gentle on the left, dropping to the valley on the right */
const PASTURE = ridge([[0, 352], [120, 346], [240, 356], [330, 368], [400, 394], [460, 426], [530, 452], [600, 470]], 12, 3, 607);
const FORE = ridge([[0, 506], [160, 500], [330, 508], [480, 512], [600, 516]], 12, 2, 609);

const rng = seeded(611);
const SCREE = Array.from({ length: 16 }, () => {
  const x = 10 + rng() * 580;
  const top = yAt(MID, x) + 3 + rng() * 8;
  return { x, top, len: 22 + rng() * 30, w: 7 + rng() * 9 };
});
const TUFTS = Array.from({ length: 40 }, () => {
  const x = 6 + rng() * 588;
  return { x, y: yAt(PASTURE, x) + 10 + rng() * 150 };
}).filter((t) => t.y < yAt(FORE, t.x) - 4);
const SPECKS = Array.from({ length: 46 }, () => {
  const x = 6 + rng() * 588;
  return { x, y: yAt(PASTURE, x) + 8 + rng() * 140, purple: rng() > 0.45 };
}).filter((t) => t.y < yAt(FORE, t.x) - 2);
const NEAR_TUFTS = Array.from({ length: 18 }, () => {
  const x = 6 + rng() * 588;
  return { x, y: yAt(FORE, x) + 16 + rng() * 80 };
});

/* the village: flat roofs, lime-washed walls, the firewood stacked on top */
const HOUSES: { x: number; y: number; w: number; h: number }[] = [
  { x: 452, y: 348, w: 20, h: 12 },
  { x: 476, y: 352, w: 24, h: 14 },
  { x: 506, y: 346, w: 18, h: 12 },
  { x: 528, y: 354, w: 26, h: 15 },
  { x: 560, y: 348, w: 20, h: 13 },
  { x: 584, y: 356, w: 22, h: 14 },
  { x: 494, y: 364, w: 22, h: 13 },
  { x: 546, y: 368, w: 20, h: 12 },
];
const POPLARS: [number, number, number, string][] = [
  [430, 352, 22, '#7F9147'], [440, 356, 18, '#A7A048'], [596, 352, 20, '#7F9147'], [470, 372, 16, '#A7A048'], [575, 374, 18, '#7F9147'],
];

/* the path: wide at our feet, narrowing as it runs to the edge of the pasture */
const PATH_LINE: Pt[] = [[338, 600], [362, 562], [392, 524], [424, 486], [450, 452], [468, 432]];
function band(line: Pt[], w0: number, w1: number): string {
  const left: Pt[] = [];
  const right: Pt[] = [];
  line.forEach(([x, y], i) => {
    const [ax, ay] = line[Math.max(0, i - 1)];
    const [bx, by] = line[Math.min(line.length - 1, i + 1)];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    const w = (w0 + (w1 - w0) * (i / (line.length - 1))) / 2;
    left.push([x - (dy / len) * w, y + (dx / len) * w]);
    right.push([x + (dy / len) * w, y - (dx / len) * w]);
  });
  const pts = [...left, ...right.reverse()];
  return `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;
}

type Beast = { x: number; y: number; s: number; flip?: boolean; lying?: boolean; face?: string };

const SHEEP: Beast[] = [
  { x: 60, y: 368, s: 0.6 },
  { x: 120, y: 372, s: 0.62, flip: true, face: '#6E5240' },
  { x: 176, y: 378, s: 0.64, lying: true },
  { x: 30, y: 404, s: 0.78, flip: true },
  { x: 96, y: 416, s: 0.82, face: '#6E5240' },
  { x: 160, y: 430, s: 0.86, lying: true, flip: true },
  { x: 60, y: 464, s: 0.98 },
  { x: 140, y: 482, s: 1.02, flip: true, face: '#6E5240' },
  { x: 520, y: 484, s: 0.95, flip: true },
  { x: 572, y: 494, s: 1, lying: true },
];

function Sheep({ x, y, s, flip, lying, face = '#3B3331' }: Beast) {
  const by = lying ? -7 : -13;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={-8} cy={0.5} rx={18} ry={2.6} fill="#5C5A38" opacity="0.28" />
      {lying ? (
        <rect x="5" y="-2.4" width="5" height="2" rx="1" fill="#3B3331" />
      ) : (
        <g fill="#3B3331">
          <rect x="-10" y="-8" width="2.2" height="8" />
          <rect x="-5" y="-8" width="2.2" height="8" />
          <rect x="5.5" y="-8" width="2.2" height="8" />
          <rect x="10" y="-8" width="2.2" height="8" />
        </g>
      )}
      <g fill="#EFE7D6">
        <ellipse cx="0" cy={by} rx="14" ry="7.6" />
        <circle cx="-10.5" cy={by - 2} r="5" />
        <circle cx="-4.5" cy={by - 4.6} r="5.4" />
        <circle cx="2" cy={by - 5} r="5.4" />
        <circle cx="8" cy={by - 3.6} r="5" />
        <circle cx="12" cy={by - 0.4} r="4.4" />
      </g>
      <ellipse cx="0" cy={by + 4.2} rx="12" ry="2.8" fill="#D2C6AE" />
      {/* lit from the west: a warm edge on the sunward side */}
      <path d={`M2 ${by - 10} Q12 ${by - 9} 16 ${by - 3}`} fill="none" stroke="#FFF3D6" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      {lying ? null : <ellipse cx="16.4" cy={by - 3} rx="4" ry="5.2" transform={`rotate(32 16.4 ${by - 3})`} fill={face} />}
      {lying ? <ellipse cx="15" cy={by - 1} rx="4" ry="5" transform={`rotate(48 15 ${by - 1})`} fill={face} /> : null}
      <ellipse cx="13.6" cy={by - 6.4} rx="2.8" ry="1.3" transform={`rotate(-24 13.6 ${by - 6.4})`} fill={face} />
    </g>
  );
}

/* zangki (Primula obtusifolia): a rosette of leaves, and stalks with a ball of violet flowers */
function Zangki({ x, y, s, stalks = 2 }: { x: number; y: number; s: number; stalks?: number }) {
  const heads: [number, number][] = [[-6, -58], [7, -70], [-15, -46]].slice(0, stalks) as [number, number][];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-34, -12, 14, 36].map((a, i) => (
        <ellipse key={`l${i}`} cx={Math.sin((a * Math.PI) / 180) * 10} cy={-5} rx="5" ry="12" transform={`rotate(${a} ${Math.sin((a * Math.PI) / 180) * 10} -5)`} fill={i % 2 ? '#6F8C4C' : '#5F7C42'} />
      ))}
      {heads.map(([hx, hy], i) => (
        <g key={`h${i}`}>
          <path d={`M0 -4 Q${hx * 0.4} ${hy * 0.5} ${hx} ${hy}`} fill="none" stroke="#7D9056" strokeWidth="2" strokeLinecap="round" />
          {[[-6, 2], [0, -4], [6, 2], [-3, 6], [4, 6], [-7, -3], [7, -3], [0, 3]].map(([fx, fy], k) => (
            <g key={`f${k}`}>
              <circle cx={hx + fx} cy={hy + fy} r="4.2" fill={k % 3 === 0 ? '#9A78C4' : '#7C58A8'} />
              <circle cx={hx + fx} cy={hy + fy} r="1.1" fill="#F2D36B" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

/* pag (Hymenidium brunonis): a white umbel cupped in papery, green-veined bracts, over feathery leaves */
function Pag({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-50, -20, 24, 52].map((a, i) => (
        <g key={`fl${i}`} transform={`rotate(${a})`}>
          <path d="M0 0 L0 -26" stroke="#5F7C42" strokeWidth="1.6" />
          {[-6, -12, -18, -24].map((yy, k) => (
            <path key={k} d={`M0 ${yy} l-6 -4 M0 ${yy} l6 -4`} stroke="#6F8C4C" strokeWidth="1.4" strokeLinecap="round" />
          ))}
        </g>
      ))}
      <path d="M0 0 Q2 -34 0 -62" fill="none" stroke="#7D9056" strokeWidth="2.4" strokeLinecap="round" />
      {/* the bracts, a cup under the head */}
      {[-60, -32, -8, 16, 40, 64].map((a, i) => (
        <g key={`b${i}`} transform={`rotate(${a} 0 -62)`}>
          <ellipse cx="0" cy="-70" rx="4.6" ry="10" fill="#F1EEE2" stroke="#9DB07A" strokeWidth="0.8" />
          <path d="M0 -62 L0 -78" stroke="#9DB07A" strokeWidth="0.7" />
        </g>
      ))}
      {/* the umbel: a dome of small white flowers */}
      <ellipse cx="0" cy="-70" rx="15" ry="8" fill="#E9E6D8" />
      {[[-11, -71], [-6, -76], [0, -78], [6, -76], [11, -71], [-5, -70], [5, -70], [0, -73], [-9, -66], [9, -66], [0, -66]].map(([fx, fy], k) => (
        <circle key={`u${k}`} cx={fx} cy={fy} r="2.6" fill="#FBF9F1" stroke="#D7D2BF" strokeWidth="0.5" />
      ))}
    </g>
  );
}

/* Dawa Wazir: brown, moustached, a grey Kinnauri cap with its green band, a long brown wool robe and a maroon sash */
const DAWA_SKIN = '#A06C4A';
/* his friend: fair, a cream wool coat with a dark sash, a charcoal cap with a maroon band, the kilta on his back */
const FRIEND_SKIN = '#E4C09C';

export default function TenfaCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Tenfa: late afternoon on a high pasture in the bare mountains of upper Kinnaur. A shepherd holds out a bundle of purple and white mountain flowers to his friend, who carries a basket on his back and is about to take the path down to the village below, its flat roofs stacked with firewood. Sheep graze around them, and the same flowers grow in the grass in front."
    >
      <defs>
        <linearGradient id="tf-sky" x1="0" y1="0" x2="0" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A9C2D0" />
          <stop offset="0.45" stopColor="#C9D5D2" />
          <stop offset="0.8" stopColor="#EBDCB8" />
          <stop offset="1" stopColor="#F3D9A6" />
        </linearGradient>
        <radialGradient id="tf-sun">
          <stop offset="0" stopColor="#FFF6DD" stopOpacity="0.95" />
          <stop offset="0.25" stopColor="#FCE7B6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F8DDA4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tf-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3DFB6" stopOpacity="0" />
          <stop offset="0.5" stopColor="#F3DFB6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F3DFB6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tf-mid" x1="0" y1="236" x2="0" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C9AC82" />
          <stop offset="1" stopColor="#B29270" />
        </linearGradient>
        <linearGradient id="tf-pasture" x1="0" y1="344" x2="0" y2="510" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#B9B27A" />
          <stop offset="1" stopColor="#9C9864" />
        </linearGradient>
        <linearGradient id="tf-fore" x1="0" y1="498" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8F8D5C" />
          <stop offset="1" stopColor="#76764C" />
        </linearGradient>
        <radialGradient id="tf-warm">
          <stop offset="0" stopColor="#FFD99A" stopOpacity="0.32" />
          <stop offset="1" stopColor="#FFD99A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={S} height={S} fill="url(#tf-sky)" />
      <circle cx="500" cy="118" r="190" fill="url(#tf-sun)" />
      <circle cx="500" cy="118" r="17" fill="#FFF8E6" />

      {/* the snows, warm in the late light */}
      <path d={fillDown(FAR, S)} fill="#ABA2A4" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#8F8792" opacity="0.5" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FCF1DD" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#E2CDBF" />)}
      <rect x="0" y="214" width={S} height="64" fill="url(#tf-haze)" />

      {/* bare mountains, streaked with scree */}
      <path d={fillDown(MID, S)} fill="url(#tf-mid)" />
      {SCREE.map((sc, i) => (
        <g key={`sc${i}`}>
          <path d={`M${sc.x.toFixed(1)} ${sc.top.toFixed(1)} Q${(sc.x + sc.w * 0.25).toFixed(1)} ${(sc.top + sc.len * 0.6).toFixed(1)} ${(sc.x + sc.w * 1.3).toFixed(1)} ${(sc.top + sc.len).toFixed(1)} Q${sc.x.toFixed(1)} ${(sc.top + sc.len * 1.1).toFixed(1)} ${(sc.x - sc.w * 1.3).toFixed(1)} ${(sc.top + sc.len).toFixed(1)} Q${(sc.x - sc.w * 0.25).toFixed(1)} ${(sc.top + sc.len * 0.6).toFixed(1)} ${sc.x.toFixed(1)} ${sc.top.toFixed(1)} Z`} fill="#D9C29B" opacity="0.3" />
          <path d={`M${sc.x.toFixed(1)} ${sc.top.toFixed(1)} Q${(sc.x - 2).toFixed(1)} ${(sc.top + sc.len * 0.5).toFixed(1)} ${(sc.x + 1).toFixed(1)} ${(sc.top + sc.len * 0.8).toFixed(1)}`} fill="none" stroke="#A3846A" strokeWidth="1" opacity="0.5" />
        </g>
      ))}
      <path d={fillDown(ACROSS, S)} fill="#A68867" />
      {[318, 330].map((y, i) => (
        <path key={`ac${i}`} d={`M${330 + i * 30} ${y} Q440 ${y - 6} 600 ${y + 4}`} fill="none" stroke="#977A5B" strokeWidth="1.2" opacity="0.7" />
      ))}

      {/* the valley floor: green terraces, a gold field, the village */}
      <path d={fillDown(FLOOR, S)} fill="#8E9C57" />
      {[356, 364, 373, 382, 392].map((y, i) => (
        <path key={`te${i}`} d={`M${372 + i * 6} ${y} Q480 ${y - 5} 600 ${y - 1}`} fill="none" stroke={i % 2 ? '#A8B36A' : '#7E8C4C'} strokeWidth="1.6" />
      ))}
      <path d="M516 372 Q552 368 590 371 L592 380 Q552 377 514 381 Z" fill="#CDB76A" />
      {POPLARS.map(([x, y, h, c], i) => (
        <g key={`po${i}`}>
          <path d={`M${x} ${y} L${x} ${y - h * 0.3}`} stroke="#5A4A36" strokeWidth="1.2" />
          <ellipse cx={x} cy={y - h * 0.6} rx={h * 0.18} ry={h * 0.5} fill={c} />
        </g>
      ))}
      {HOUSES.map((h, i) => (
        <g key={`ho${i}`} transform={`translate(${h.x} ${h.y})`}>
          <rect x={-h.w / 2} y={-h.h} width={h.w} height={h.h} fill="#F2E8D6" />
          <rect x={-h.w / 2} y={-h.h} width={h.w * 0.3} height={h.h} fill="#D9CDB8" />
          <rect x={-h.w / 2 - 1} y={-h.h - 2.4} width={h.w + 2} height={2.4} fill="#8A4A36" />
          <rect x={-h.w / 2 + 2} y={-h.h - 5} width={h.w * 0.6} height={2.6} fill="#7A5A3C" />
          <rect x={-2} y={-h.h + 4} width={3} height={3.4} fill="#3A3230" />
          {h.w > 20 ? <rect x={h.w / 2 - 7} y={-h.h + 4} width={3} height={3.4} fill="#3A3230" /> : null}
        </g>
      ))}
      {/* a small white chorten at the head of the village, and a line of prayer flags */}
      <g transform="translate(424 360)">
        <rect x="-6" y="-4" width="12" height="4" fill="#E9E2D2" />
        <rect x="-4.4" y="-7.4" width="8.8" height="3.6" fill="#F2ECDF" />
        <path d="M-4 -7.4 Q-4 -14 0 -14.6 Q4 -14 4 -7.4 Z" fill="#F6F1E6" />
        <rect x="-0.8" y="-21" width="1.6" height="6.6" fill="#C9A24E" />
      </g>
      <path d="M432 336 Q450 344 468 342" fill="none" stroke="#6E6254" strokeWidth="0.7" />
      {['#3E6FB0', '#F4F1E6', '#B8383A', '#3E8A5A', '#E2B53E', '#3E6FB0', '#F4F1E6', '#B8383A'].map((c, i) => {
        const t = (i + 0.5) / 8;
        const x = 432 + t * 36;
        const y = 336 + Math.sin(t * Math.PI) * 6 + t * 5;
        return <rect key={`pf${i}`} x={x - 1.8} y={y} width="3.6" height="4.4" fill={c} />;
      })}
      {/* the trail down to the village, on the far side */}
      <path d="M462 414 Q486 400 470 390 Q456 380 488 372 Q506 367 500 362" fill="none" stroke="#C9B98E" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />

      {/* the pasture, Pabang */}
      <path d={fillDown(PASTURE, S)} fill="url(#tf-pasture)" />
      <path d={`M0 ${yAt(PASTURE, 0) + 3} ${PASTURE.map(([x, y]) => `L${x} ${(y + 3).toFixed(1)}`).join(' ')}`} fill="none" stroke="#D3C892" strokeWidth="2" opacity="0.75" />
      {TUFTS.map((t, i) => (
        <path key={`t${i}`} d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l-3 -7 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -8.5 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l3 -7`} stroke="#86804F" strokeWidth="1.3" strokeLinecap="round" />
      ))}
      {SPECKS.map((p, i) => (
        <circle key={`p${i}`} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="1.6" fill={p.purple ? '#8E6CB8' : '#F6F3E8'} />
      ))}
      {/* a cairn at the edge, where the path drops */}
      <g transform="translate(486 446)">
        <ellipse cx="0" cy="-3" rx="9" ry="4" fill="#8C847A" />
        <ellipse cx="0" cy="-8" rx="7" ry="3.4" fill="#9E968B" />
        <ellipse cx="0" cy="-12.6" rx="5" ry="2.8" fill="#8C847A" />
        <ellipse cx="0" cy="-16" rx="3" ry="2" fill="#A39B90" />
      </g>

      {SHEEP.filter((b) => b.y < 470).map((b, i) => <Sheep key={`sh${i}`} {...b} />)}

      {/* the near ground */}
      <path d={fillDown(FORE, S)} fill="url(#tf-fore)" />
      <path d={`M0 ${yAt(FORE, 0) + 2} ${FORE.map(([x, y]) => `L${x} ${(y + 2).toFixed(1)}`).join(' ')}`} fill="none" stroke="#A3A06A" strokeWidth="2" opacity="0.6" />
      <path d={band(PATH_LINE, 44, 6)} fill="#D2C399" />
      <path d={band(PATH_LINE, 24, 3)} fill="#DED1A9" opacity="0.75" />
      {NEAR_TUFTS.map((t, i) => (
        <path key={`nt${i}`} d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l-4 -9 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -11 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l4 -9`} stroke="#5E6140" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      {SHEEP.filter((b) => b.y >= 470).map((b, i) => <Sheep key={`shn${i}`} {...b} />)}

      {/* long shadows, cast east */}
      <path d="M226 568 L256 568 L150 588 L118 584 Z" fill="#4E4C30" opacity="0.32" />
      <path d="M350 574 L380 574 L268 594 L236 590 Z" fill="#4E4C30" opacity="0.32" />

      {/* Dawa Wazir, holding out the flowers */}
      <g transform="translate(244 568) scale(1.52)">
        {/* the staff in his far hand */}
        <path d="M-25 -146 L-28 2" stroke="#6E5236" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-9 -104 Q-18 -92 -24 -80" fill="none" stroke="#6A5748" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="-25" cy="-78" r="3.5" fill={DAWA_SKIN} />
        {/* legs and boots under the robe */}
        <path d="M-9 0 L-8 -30 L-1 -30 L-2 0 Z" fill="#35333A" />
        <path d="M3 0 L3 -30 L10 -30 L11 0 Z" fill="#3D3B42" />
        <ellipse cx="-3" cy="0.4" rx="7" ry="2.6" fill="#241D1A" />
        <ellipse cx="9.4" cy="0.4" rx="7" ry="2.6" fill="#241D1A" />
        {/* the long robe, crossed over at the front, with a rust trim */}
        <path d="M-16 -26 L-12 -108 Q0 -114 13 -108 L18 -26 Q1 -21 -16 -26 Z" fill="#7C6858" />
        <path d="M-5 -107 Q4 -92 12 -74" fill="none" stroke="#A65A3A" strokeWidth="2.2" />
        <path d="M12 -74 L15 -28" stroke="#A65A3A" strokeWidth="2" />
        <path d="M-15.6 -30 Q1 -25 17.6 -30" fill="none" stroke="#A65A3A" strokeWidth="2" />
        {/* lit edge on the sunward side */}
        <path d="M13.4 -106 L17.4 -30" stroke="#B49B7E" strokeWidth="1.8" opacity="0.9" />
        {/* maroon sash, its end hanging */}
        <path d="M-13.4 -76 L15.4 -76 L15.8 -69 L-13.8 -69 Z" fill="#7A2E34" />
        <path d="M-10 -70 L-13 -52 L-7.6 -53 Z" fill="#69262C" />
        {/* head */}
        <rect x="-3" y="-122" width="7" height="12" fill={DAWA_SKIN} />
        <circle cx="1" cy="-129" r="10.5" fill={DAWA_SKIN} />
        <path d="M10.6 -131 q3 2.4 0.3 4.4 Z" fill={DAWA_SKIN} />
        <path d="M-10 -127 Q-11 -134 -6 -136 L-6 -126 Z" fill="#231C1A" />
        <circle cx="-4.5" cy="-127.5" r="2.1" fill="#86573A" />
        <circle cx="6.4" cy="-130" r="1.1" fill="#1E1916" />
        <path d="M4.4 -133.4 q2.4 -1.2 4.8 0" fill="none" stroke="#231C1A" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M3.6 -123.6 Q7.6 -125.6 11.4 -123.4 Q8 -122.2 3.6 -123.6 Z" fill="#2B201C" />
        <path d="M10.6 -128 q2 0.6 0.6 1.6" fill={DAWA_SKIN} />
        {/* the Kinnauri cap: grey felt, the green velvet band folded up in front */}
        <path d="M-11 -133.4 Q-12.4 -144.6 1 -146.4 Q14.4 -144.6 13 -133.4 Q1 -136.6 -11 -133.4 Z" fill="#8E8B85" />
        <path d="M-11.6 -133 Q1 -137 13.6 -133 L13.2 -138.6 Q1 -142.4 -11.2 -138.6 Z" fill="#3E6B4C" />
        <path d="M-10.6 -138.4 Q1 -142 12.8 -138.4" fill="none" stroke="#5A8A64" strokeWidth="0.9" />
        {/* near arm, held out with the flowers */}
        <path d="M8 -102 Q22 -96 32 -90" fill="none" stroke="#7C6858" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="34" cy="-89" r="3.6" fill={DAWA_SKIN} />
        {/* the bundle: zangki and pag, the tenfach */}
        <path d="M33 -88 L38 -108 M34 -88 L45 -104 M35 -88 L48 -96 M33.6 -88 L40 -100" stroke="#6F8C4C" strokeWidth="1.2" strokeLinecap="round" />
        {[[38, -110], [46, -105]].map(([fx, fy], i) => (
          <g key={`dz${i}`}>
            {[[-2.4, 0], [2.4, 0], [0, -2.4], [0, 2], [-2, -2], [2, -2]].map(([a, b], k) => (
              <circle key={k} cx={fx + a} cy={fy + b} r="2" fill={k % 2 ? '#9A78C4' : '#7C58A8'} />
            ))}
          </g>
        ))}
        <ellipse cx="49" cy="-97" rx="4.6" ry="2.6" fill="#F6F3E8" stroke="#A9BB84" strokeWidth="0.6" />
        <ellipse cx="40.6" cy="-101.4" rx="3.6" ry="2.2" fill="#F6F3E8" stroke="#A9BB84" strokeWidth="0.6" />
      </g>

      {/* his friend, the kilta on his back, reaching for the flowers */}
      <g transform="translate(366 574) scale(-1.5 1.5)">
        {/* the kilta: a woven cone, wide at the top, a bundle wrapped inside */}
        <path d="M-12 -118 Q-22 -128 -32 -122 L-28 -134 Q-20 -140 -12 -132 Z" fill="#8A3A3A" />
        <path d="M-38 -128 L-6 -130 L-13 -62 L-25 -60 Z" fill="#B48A56" />
        {[-118, -106, -94, -82, -70].map((y, i) => (
          <path key={`kw${i}`} d={`M${-37 + i * 1.6} ${y} Q-22 ${y + 3} ${-7 - i * 1.4} ${y - 1}`} fill="none" stroke="#8E6A3E" strokeWidth="1.1" />
        ))}
        {[-31, -24, -17, -11].map((x, i) => (
          <path key={`kv${i}`} d={`M${x} -129 L${-21 + (x + 21) * 0.3} -62`} stroke="#9C7848" strokeWidth="0.8" />
        ))}
        <ellipse cx="-22" cy="-129" rx="16" ry="3.2" fill="#9C7444" />
        {/* legs */}
        <path d="M-9 0 L-7 -48 L0 -48 L-2 0 Z" fill="#55575F" />
        <path d="M3 0 L2 -48 L10 -48 L12 0 Z" fill="#5E6068" />
        <ellipse cx="-3" cy="0.4" rx="7" ry="2.6" fill="#241D1A" />
        <ellipse cx="10" cy="0.4" rx="7" ry="2.6" fill="#241D1A" />
        {/* cream wool coat, belted with a dark sash */}
        <path d="M-15 -42 L-12 -108 Q0 -114 13 -108 L17 -42 Q1 -37 -15 -42 Z" fill="#E6DECD" />
        <path d="M8 -108 L10 -41" stroke="#C9BDA6" strokeWidth="1.4" />
        <path d="M-13.2 -78 L15 -78 L15.4 -71 L-13.5 -71 Z" fill="#3D4250" />
        <path d="M-11 -72 L-13 -58 L-8.6 -59 Z" fill="#343846" />
        {/* the kilta's strap, and his hand on it */}
        <path d="M-6 -110 Q2 -100 7 -90" fill="none" stroke="#6E4E30" strokeWidth="2.4" />
        <path d="M-8 -104 Q-6 -92 1 -94" fill="none" stroke="#DCD2BE" strokeWidth="6.2" strokeLinecap="round" />
        <circle cx="3" cy="-95" r="3.4" fill={FRIEND_SKIN} />
        {/* head */}
        <rect x="-3" y="-122" width="7" height="12" fill={FRIEND_SKIN} />
        <circle cx="1" cy="-129" r="10.5" fill={FRIEND_SKIN} />
        <path d="M10.6 -131 q3 2.4 0.3 4.4 Z" fill={FRIEND_SKIN} />
        <path d="M-10 -127 Q-11 -136 -4 -137 L-4 -132 Q-8 -131 -7 -125 Z" fill="#2A211D" />
        <circle cx="-4.5" cy="-127.5" r="2.1" fill="#C99A74" />
        <circle cx="6.4" cy="-130" r="1.1" fill="#1E1916" />
        <path d="M4.6 -133.4 q2.4 -1 4.6 0.2" fill="none" stroke="#2A211D" strokeWidth="1" strokeLinecap="round" />
        <path d="M6.4 -122.6 q2 0.9 3.6 -0.2" fill="none" stroke="#A86A50" strokeWidth="1" strokeLinecap="round" />
        {/* charcoal cap with a maroon band */}
        <path d="M-11 -133.4 Q-12.4 -144.2 1 -145.8 Q14.4 -144.2 13 -133.4 Q1 -136.6 -11 -133.4 Z" fill="#46444A" />
        <path d="M-11.6 -133 Q1 -137 13.6 -133 L13.2 -138 Q1 -141.6 -11.2 -138 Z" fill="#7A2E3A" />
        {/* near arm, reaching for the flowers */}
        <path d="M8 -102 Q20 -98 30 -94" fill="none" stroke="#E6DECD" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="32" cy="-93.4" r="3.5" fill={FRIEND_SKIN} />
      </g>

      {/* zangki and pag in the near grass */}
      <Zangki x={34} y={596} s={0.95} stalks={3} />
      <Zangki x={92} y={600} s={0.8} />
      <Zangki x={146} y={598} s={0.7} stalks={1} />
      <Pag x={496} y={598} s={0.85} />
      <Pag x={548} y={600} s={1.05} />
      <Pag x={586} y={596} s={0.75} />

      {/* the low sun's warmth over everything */}
      <circle cx="470" cy="200" r="320" fill="url(#tf-warm)" />

      <CoverTitle lines={['Tenfa']} overline="KINNAURI" color="#22303A" overlineColor="#3D586B" />
    </svg>
  );
}
