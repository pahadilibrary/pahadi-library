import type { Pt } from '@/lib/landscape';

/**
 * Pieces shared by the pictures for Karn Maharaj and Chalda Mahasu: people as
 * silhouettes in a pose, the drums and the horn, the hill houses, the
 * palanquin, and the shuppa.
 *
 * The page shows the pictures in ink and paper, keeping only a warm, bright
 * gold, so the gold here is what the eye is meant to find: the drums of gold,
 * the gold that falls from the shuppa, a lamp, the sun on a roof. The shaded
 * gold falls to grey, and gives the gold its shape.
 */

export const GOLD = '#D9A53A';
export const GOLD_LIGHT = '#EDC765';
export const GOLD_PALE = '#F6DD8C';
export const GOLD_SHADE = '#A87A26';
export const SILVER = '#E4E5E1';
export const SILVER_SHADE = '#B4B8B7';
export const HIDE = '#EEE7D6';

/** A tapering ribbon along a quadratic curve: wisps, streams of sand */
export function ribbon(p0: Pt, c: Pt, p1: Pt, w0: number, tip = 0.6, w1?: number): string {
  const side: Pt[] = [];
  const back: Pt[] = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const u = 1 - t;
    const x = u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0];
    const y = u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1];
    const dx = 2 * u * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
    const dy = 2 * u * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
    const l = Math.hypot(dx, dy) || 1;
    const hw = (w1 === undefined ? w0 * Math.pow(u, 0.85) + tip : w0 + (w1 - w0) * t) / 2;
    side.push([x - (dy / l) * hw, y + (dx / l) * hw]);
    back.push([x + (dy / l) * hw, y - (dx / l) * hw]);
  }
  return `M${[...side, ...back.reverse()].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;
}

const f = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const line = (pts: Pt[]) => `M${pts.map(f).join(' L')}`;

/** A pose, feet near (0, 0), about 125 tall when standing, facing right */
export interface Pose {
  neck: Pt;
  hip: Pt;
  head: Pt;
  knees: [Pt, Pt];
  feet: [Pt, Pt];
  elbows: [Pt, Pt];
  hands: [Pt, Pt];
}

export const POSES = {
  stand: { neck: [0, -102], hip: [0, -58], head: [2, -116], knees: [[4, -30], [-4, -30]], feet: [[9, 0], [-6, 0]], elbows: [[6, -80], [-5, -80]], hands: [[8, -58], [-7, -58]] },
  /* leaning back on a strap held out in front */
  pull: { neck: [-24, -98], hip: [-5, -56], head: [-28, -112], knees: [[8, -30], [-14, -28]], feet: [[19, 0], [-22, 0]], elbows: [[-4, -84], [-8, -82]], hands: [[14, -78], [10, -76]] },
  /* down on one knee, arms reaching to lift */
  lift: { neck: [8, -82], hip: [-6, -40], head: [16, -94], knees: [[16, -28], [-10, -4]], feet: [[19, 0], [-34, -2]], elbows: [[20, -60], [14, -58]], hands: [[32, -42], [27, -40]] },
  /* bent under a load, climbing */
  climb: { neck: [16, -96], hip: [0, -54], head: [25, -107], knees: [[17, -32], [-6, -26]], feet: [[22, -8], [-14, 0]], elbows: [[10, -78], [5, -76]], hands: [[10, -100], [5, -98]] },
  /* both arms raised high, holding something up */
  raise: { neck: [2, -102], hip: [0, -58], head: [5, -116], knees: [[5, -30], [-4, -30]], feet: [[10, 0], [-7, 0]], elbows: [[16, -124], [8, -126]], hands: [[22, -148], [14, -150]] },
  /* watching, one hand up */
  wonder: { neck: [1, -102], hip: [0, -58], head: [4, -116], knees: [[4, -30], [-4, -30]], feet: [[9, 0], [-6, 0]], elbows: [[16, -100], [-6, -80]], hands: [[14, -122], [-6, -58]] },
  /* holding something out at the shoulder, tipping it forward */
  tip: { neck: [3, -102], hip: [0, -58], head: [6, -116], knees: [[5, -30], [-4, -30]], feet: [[10, 0], [-7, 0]], elbows: [[22, -86], [15, -84]], hands: [[38, -98], [31, -96]] },
  /* carrying a pole on the shoulder, walking */
  carry: { neck: [3, -101], hip: [0, -57], head: [6, -115], knees: [[10, -30], [-6, -30]], feet: [[18, 0], [-14, 0]], elbows: [[12, -94], [-8, -84]], hands: [[10, -106], [-4, -64]] },
} satisfies Record<string, Pose>;

/** A person, as a silhouette in a pose: coat to the knee, a pahadi cap */
export function Person({
  pose,
  x,
  y,
  s = 1,
  fill = '#15181E',
  flip = false,
  cap = true,
}: {
  pose: Pose;
  x: number;
  y: number;
  s?: number;
  fill?: string;
  flip?: boolean;
  cap?: boolean;
}) {
  const { neck, hip, head, knees, feet, elbows, hands } = pose;
  const dx = hip[0] - neck[0];
  const dy = hip[1] - neck[1];
  const l = Math.hypot(dx, dy) || 1;
  const d: Pt = [dx / l, dy / l];
  const n: Pt = [-d[1], d[0]];
  const at = (b: Pt, nn: number, dd: number): Pt => [b[0] + n[0] * nn + d[0] * dd, b[1] + n[1] * nn + d[1] * dd];
  const coat = [at(neck, 9, 1), at(neck, -9, 1), at(hip, -14, 20), at(hip, 14, 20)];
  const front = at(neck, 7, 5);
  const back = at(neck, -7, 5);
  const [hx, hy] = head;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={fill} stroke={fill} strokeLinecap="round" strokeLinejoin="round">
      <path d={line([hip, knees[1], feet[1]])} fill="none" strokeWidth="10" />
      <path d={line([back, elbows[1], hands[1]])} fill="none" strokeWidth="8" />
      <path d={line([hip, knees[0], feet[0]])} fill="none" strokeWidth="10" />
      <path d={`M${coat.map(f).join(' L')} Z`} strokeWidth="3" />
      <path d={line([front, elbows[0], hands[0]])} fill="none" strokeWidth="8" />
      <path d={line([neck, at(neck, 0, -8)])} fill="none" strokeWidth="9" />
      <circle cx={hx} cy={hy} r="10" stroke="none" />
      {cap ? <path d={`M${hx - 10.5} ${hy - 3} L${hx - 9} ${hy - 13} L${hx + 10} ${hy - 14} L${hx + 11} ${hy - 4} Z`} stroke="none" /> : null}
    </g>
  );
}

/** A dhol on its side: a barrel of gold, laced, its far head silver-rimmed. 110 long, centred on (0, 0) */
export function Dhol({ x, y, s = 1, a = 0, body = GOLD, light = GOLD_LIGHT }: { x: number; y: number; s?: number; a?: number; body?: string; light?: string }) {
  const lace = Array.from({ length: 9 }, (_, i) => `${-46 + i * 11.5} ${i % 2 ? 33 : -33}`).join(' L');
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <ellipse cx="-55" cy="0" rx="11" ry="36" fill={SILVER_SHADE} />
      <path d="M-55 -36 Q0 -45 55 -36 L55 36 Q0 45 -55 36 Z" fill={body} />
      <path d="M-55 -30 Q0 -39 55 -30" fill="none" stroke={light} strokeWidth="5" opacity="0.9" />
      <path d="M-55 28 Q0 37 55 28" fill="none" stroke={GOLD_SHADE} strokeWidth="6" opacity="0.7" />
      <path d={`M${lace}`} fill="none" stroke="#4A3818" strokeWidth="1.8" />
      <path d="M-50 -38 Q-49 0 -50 38" fill="none" stroke={SILVER} strokeWidth="5" />
      <path d="M50 -38 Q49 0 50 38" fill="none" stroke={SILVER} strokeWidth="5" />
      <ellipse cx="55" cy="0" rx="12" ry="36" fill={SILVER} />
      <ellipse cx="55" cy="0" rx="9" ry="31" fill={HIDE} />
      <ellipse cx="56.5" cy="0" rx="3.6" ry="11" fill="#D8CFBA" />
    </g>
  );
}

/** A nagara: a bowl of gold with a hide stretched over it. 60 wide, its top at (0, 0) */
export function Nagara({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 0 Q-31 30 0 36 Q31 30 30 0 Z" fill={GOLD} />
      <path d="M-24 6 Q-24 26 -6 32" fill="none" stroke={GOLD_LIGHT} strokeWidth="4" strokeLinecap="round" />
      <path d="M12 32 Q26 26 28 8" fill="none" stroke={GOLD_SHADE} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="0" cy="0" rx="31" ry="8" fill={SILVER} />
      <ellipse cx="0" cy="-0.6" rx="27" ry="6.4" fill={HIDE} />
    </g>
  );
}

/** A karnal: the long horn, mouthpiece at (0, 0), its bell flaring to the right */
export function Karnal({ x, y, s = 1, a = 0 }: { x: number; y: number; s?: number; a?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 -2 L120 -4.5 Q146 -6 158 -24 L162 24 Q146 6 120 4.5 L0 2 Z" fill={GOLD} />
      <path d="M0 -1 L120 -3" stroke={GOLD_PALE} strokeWidth="1.4" />
      {[30, 64, 98].map((k) => <rect key={k} x={k} y="-5" width="5" height="10" rx="1" fill={GOLD_SHADE} />)}
      <ellipse cx="160" cy="0" rx="4.5" ry="24" fill={GOLD_SHADE} />
      <circle cx="-2" cy="0" r="3" fill={GOLD_SHADE} />
    </g>
  );
}

/** A hill house: two or three storeys of wood and stone under a slate roof. Base centred on (x, y) */
export function House({
  x,
  y,
  w = 56,
  h = 40,
  s = 1,
  wall = '#7A7064',
  timber = '#4C443B',
  roof = '#3B4047',
  lit,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  s?: number;
  wall?: string;
  timber?: string;
  roof?: string;
  lit?: string;
}) {
  const storeys = h > 34 ? 3 : 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={wall} />
      {Array.from({ length: storeys - 1 }, (_, i) => {
        const yy = -h + ((i + 1) * h) / storeys;
        return <rect key={i} x={-w / 2 - 2} y={yy - 2} width={w + 4} height="3.4" fill={timber} />;
      })}
      {Array.from({ length: storeys }, (_, i) =>
        [-w / 4, w / 4].map((wx) => (
          <rect key={`${i}${wx}`} x={wx - 3.5} y={-h + (i * h) / storeys + 4} width="7" height={h / storeys - 9} fill={lit && i === storeys - 1 && wx > 0 ? lit : timber} />
        )),
      )}
      <path d={`M${-w / 2 - 8} ${-h + 1} L${-w / 2 + w * 0.18} ${-h - 12} L${w / 2 - w * 0.18} ${-h - 12} L${w / 2 + 8} ${-h + 1} Z`} fill={roof} />
      <path d={`M${-w / 2 - 8} ${-h + 1} L${w / 2 + 8} ${-h + 1}`} stroke="#22262B" strokeWidth="1.6" />
    </g>
  );
}

/** A shuppa: the winnowing basket, its open lip toward +x. About 80 across */
export function Shuppa({ x, y, s = 1, a = 0 }: { x: number; y: number; s?: number; a?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M-36 -30 Q-44 0 -36 30 L30 22 Q40 0 30 -22 Z" fill="#B49A6E" />
      <path d="M-36 -30 Q-44 0 -36 30" fill="none" stroke="#7E6A48" strokeWidth="7" strokeLinecap="round" />
      {[-24, -12, 0, 12, 24].map((k) => <path key={k} d={`M${k} ${-26 + Math.abs(k) * 0.1} L${k + 2} ${26 - Math.abs(k) * 0.1}`} stroke="#94805A" strokeWidth="1.4" />)}
      {[-18, -6, 6, 18].map((k) => <path key={k} d={`M-34 ${k} Q0 ${k * 1.05} 33 ${k * 0.8}`} fill="none" stroke="#9C8762" strokeWidth="1.2" />)}
      <path d="M30 -22 Q40 0 30 22" fill="none" stroke="#C8B188" strokeWidth="2.4" />
    </g>
  );
}

/** A god's palanquin of silver, a gold umbrella over it, carried on two poles. Base of the box at (0, 0), 70 wide */
export function Palanquin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-80" y="-6" width="160" height="7" rx="3.5" fill={SILVER_SHADE} />
      <path d="M-35 0 L-35 -44 Q0 -52 35 -44 L35 0 Z" fill={SILVER} />
      {[-24, -8, 8, 24].map((k) => <rect key={k} x={k - 5} y="-38" width="10" height="30" rx="2" fill="none" stroke={SILVER_SHADE} strokeWidth="1.6" />)}
      <path d="M-38 -44 Q0 -56 38 -44" fill="none" stroke={SILVER_SHADE} strokeWidth="3" />
      <path d="M-26 -46 Q-10 -36 -2 -50 Q8 -36 26 -46" fill="none" stroke="#B23A3E" strokeWidth="3" />
      <path d="M0 -52 V-78" stroke={GOLD_SHADE} strokeWidth="2.4" />
      <path d="M-22 -76 Q0 -98 22 -76 Z" fill={GOLD} />
      {Array.from({ length: 9 }, (_, i) => -20 + i * 5).map((k) => <path key={k} d={`M${k} -76 v5`} stroke={GOLD_LIGHT} strokeWidth="1.6" />)}
      <circle cx="0" cy="-98" r="3" fill={GOLD_LIGHT} />
    </g>
  );
}

/** A ghost: a pale wisp with a head and hollow eyes, its tail at (0, 0), about 85 tall */
export function Ghost({ x, y, s = 1, a = 0, flip = false, fill = '#F4F1EA', o = 0.72 }: { x: number; y: number; s?: number; a?: number; flip?: boolean; fill?: string; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <path d="M-15 -64 Q-17 -84 0 -86 Q17 -84 15 -64 Q13 -44 7 -28 Q2 -12 12 0 Q-7 -5 -7 -24 Q-9 -44 -15 -64 Z" fill={fill} />
      <path d="M-12 -56 Q-30 -54 -40 -38" fill="none" stroke={fill} strokeWidth="5" strokeLinecap="round" />
      <path d="M12 -56 Q31 -55 38 -42" fill="none" stroke={fill} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="-5.4" cy="-70" rx="2.8" ry="4" fill="#2A2C33" />
      <ellipse cx="5.4" cy="-70" rx="2.8" ry="4" fill="#2A2C33" />
      <ellipse cx="0" cy="-59" rx="2.6" ry="3.4" fill="#2A2C33" />
    </g>
  );
}

/** A ransingha: the curved horn, mouthpiece at (0, 0), its bell to the right */
export function Ransingha({ x, y, s = 1, a = 0 }: { x: number; y: number; s?: number; a?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="none" strokeLinecap="round">
      <path d="M0 0 C34 -6 40 -46 78 -46 C116 -46 112 -8 146 -10" stroke={GOLD} strokeWidth="6" />
      <path d="M2 -2 C34 -8 40 -46 78 -48" stroke={GOLD_PALE} strokeWidth="1.6" />
      <path d="M140 -12 Q156 -14 164 -30 L168 10 Q156 -4 140 -6 Z" fill={GOLD} stroke="none" />
      <ellipse cx="166" cy="-10" rx="4" ry="20" fill={GOLD_SHADE} stroke="none" />
      {[40, 100].map((k) => <circle key={k} cx={k} cy={k === 40 ? -30 : -36} r="4.4" fill={GOLD_SHADE} stroke="none" />)}
    </g>
  );
}

/** A sack of sand on a man's back, a rope over his shoulder. Centre at (0, 0), about 36 × 44 */
export function Sack({ x, y, s = 1, a = 0 }: { x: number; y: number; s?: number; a?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M-16 -16 Q-22 6 -14 20 Q0 26 14 20 Q22 6 16 -16 Q8 -24 0 -22 Q-8 -24 -16 -16 Z" fill="#8F877A" />
      <path d="M-6 -22 L0 -30 L6 -22" fill="#8F877A" />
      <path d="M-8 -21 Q0 -17 8 -21" fill="none" stroke="#5C564C" strokeWidth="2" />
      <path d="M-12 -4 Q0 2 12 -4 M-13 9 Q0 14 13 9" fill="none" stroke="#7A7366" strokeWidth="1.6" />
    </g>
  );
}

/** A four-pointed glint */
export function Glint({ x, y, r, fill = '#FFF6DA' }: { x: number; y: number; r: number; fill?: string }) {
  return <path d={`M${x} ${y - r} Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y} Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r} Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y} Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r} Z`} fill={fill} />;
}

export { line as polyline };
