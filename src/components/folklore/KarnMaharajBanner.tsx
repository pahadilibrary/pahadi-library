import { fillDown, ridge, seeded, trees, yAt } from '@/lib/landscape';
import { GOLD, GOLD_LIGHT, GOLD_PALE, GOLD_SHADE, Glint, House, Person, POSES, Sack, Shuppa } from './karn-maharaj/pieces';

/**
 * Banner — The Battle of the Gods: Karn Maharaj and Chalda Mahasu Maharaj.
 * Morning in the meadow below Aura (Devjani). The khunds have carried the
 * Tons sand up from the river; two men winnow it in shuppas, and where it
 * falls it has turned to gold, and the light of it runs across the valley.
 * Chalda Mahasu's tent stands at the meadow's edge, the people of both sides
 * watch, and the village climbs the hill behind. No god is drawn.
 *
 * Drawn on a 1200 × 500 canvas; the page crops it (slice) on phones, keeping
 * the winnowers and the gold at the centre.
 */

const W = 1200;
const H = 500;

const FAR = ridge([[0, 214], [100, 190], [200, 206], [310, 168], [420, 196], [520, 176], [640, 204], [760, 170], [880, 198], [1000, 176], [1100, 196], [1200, 182]], 14, 5, 5101);
const MID = ridge([[0, 262], [140, 248], [280, 266], [420, 252], [560, 270], [700, 256], [840, 268], [980, 250], [1200, 262]], 12, 4, 5103);
const LEFT = ridge([[0, 290], [90, 304], [180, 326], [270, 352], [350, 380], [420, 400]], 10, 3, 5105);
const RIGHT = ridge([[780, 410], [850, 372], [920, 330], [990, 292], [1060, 262], [1130, 244], [1200, 236]], 10, 4, 5107);
const HOUSES: [number, number, number, number][] = [
  [900, 30, 46, 32], [948, 24, 50, 36], [998, 20, 46, 32], [1046, 16, 52, 36], [1096, 14, 48, 34], [1146, 12, 50, 36], [1192, 10, 46, 32],
  [870, 64, 48, 34], [920, 60, 52, 36], [972, 56, 46, 32], [1022, 52, 52, 36], [1074, 50, 48, 34], [1124, 48, 52, 36], [1176, 46, 48, 34],
];
const RAYS = Array.from({ length: 22 }, (_, i) => (i / 22) * Math.PI * 2 + 0.07);
const HEAP = (() => {
  const r = seeded(5109);
  const out: { x: number; y: number; r: number; c: string }[] = [];
  for (let i = 0; i < 90; i++) {
    const t = r();
    out.push({ x: 600 + (r() - 0.5) * 150 * (1 - t * 0.75), y: 456 - t * 34 + r() * 4, r: 3.4 + r() * 2.8, c: r() > 0.45 ? GOLD : GOLD_LIGHT });
  }
  return out.sort((a, b) => a.y - b.y);
})();
const FALL = (() => {
  const r = seeded(5111);
  return Array.from({ length: 44 }, () => {
    const y = 380 + r() * 50;
    const k = (y - 380) / 50;
    return { x: 600 + (r() - 0.5) * (10 + k * 44), y, r: 1 + r() * 1.6 + k, gold: r() < k * 1.25 };
  });
})();
const CROWD_L: [number, number, keyof typeof POSES][] = [[452, 426, 'stand'], [472, 430, 'wonder'], [494, 424, 'stand'], [438, 440, 'stand'], [462, 446, 'wonder'], [486, 444, 'stand']];
const CROWD_R: [number, number, keyof typeof POSES][] = [[710, 426, 'stand'], [732, 430, 'wonder'], [754, 424, 'stand'], [724, 446, 'stand'], [748, 444, 'wonder'], [772, 440, 'stand']];

export default function KarnMaharajBanner({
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
          ? 'The Battle of the Gods, Karn Maharaj and Chalda Mahasu Maharaj: morning in the meadow below Aura (Devjani), the village climbing the hill behind. Men carry sacks of sand up from the Tons; two men winnow it in baskets, and where it falls it turns to gold, its light running across the valley. Chalda Mahasu’s tent stands at the edge of the meadow, and the people of both sides watch.'
          : undefined
      }
    >
      <defs>
        <linearGradient id="kb-sky" x1="0" y1="0" x2="0" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9EA7B2" />
          <stop offset="0.6" stopColor="#D6D0C2" />
          <stop offset="1" stopColor="#EAE1CD" />
        </linearGradient>
        <radialGradient id="kb-shine" cx="600" cy="440" r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFD970" stopOpacity="0.8" />
          <stop offset="0.3" stopColor="#F2C45A" stopOpacity="0.32" />
          <stop offset="1" stopColor="#F2C45A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kb-stream" x1="0" y1="380" x2="0" y2="432" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A39886" />
          <stop offset="0.5" stopColor="#C9B27A" />
          <stop offset="1" stopColor={GOLD_LIGHT} />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill="url(#kb-sky)" />
      <path d={fillDown(FAR, H)} fill="#9AA2AB" />
      <path d={fillDown(MID, H)} fill="#868E97" />
      <path d={fillDown(LEFT, H)} fill="#6E767F" />
      <path d={trees(LEFT, 0, 360, 12, 16, 32, 5113)} fill="#4F565F" />
      <path d={fillDown(RIGHT, H)} fill="#6E767F" />
      <path d={trees(RIGHT, 1040, 1200, 12, 14, 28, 5115)} fill="#4F565F" />
      {HOUSES.map(([x, dy, w, h], i) => <House key={i} x={x} y={yAt(RIGHT, x) + dy + 18} w={w} h={h} wall={i % 3 ? '#857B6E' : '#958B7D'} />)}

      {/* the meadow, and the Tons below it on the left */}
      <path d="M0 400 Q600 384 1200 404 L1200 500 L0 500 Z" fill="#A49E91" />
      <path d="M0 444 Q120 452 230 476 Q290 490 320 500 L0 500 Z" fill="#7F8D9C" />
      <path d="M0 458 Q110 466 200 486 M0 474 Q80 480 140 496" fill="none" stroke="#AAB6C3" strokeWidth="1.4" opacity="0.8" />
      <path d="M0 440 Q130 446 240 470 Q300 484 340 500" fill="none" stroke="#C4BCAB" strokeWidth="5" />

      {/* the light of the gold, across everything */}
      {RAYS.map((a, i) => {
        const w = 0.03;
        const R = 900;
        return <path key={i} d={`M600 440 L${(600 + Math.cos(a - w) * R).toFixed(0)} ${(440 + Math.sin(a - w) * R).toFixed(0)} L${(600 + Math.cos(a + w) * R).toFixed(0)} ${(440 + Math.sin(a + w) * R).toFixed(0)} Z`} fill={GOLD_PALE} opacity="0.2" />;
      })}
      <rect width={W} height={H} fill="url(#kb-shine)" />

      {/* Chalda Mahasu's tent, at the meadow's edge */}
      <g transform="translate(330 414)">
        <rect x="-50" y="-30" width="100" height="30" fill="#2A292E" />
        <path d="M-50 -30 V0 M50 -30 V0" stroke="#8C8476" strokeWidth="3" />
        <path d="M-64 -34 Q-30 -62 0 -82 Q30 -62 64 -34 Z" fill="#DCD5C6" />
        {[-48, -24, 0, 24, 48].map((x) => <path key={x} d={`M0 -82 L${x * 1.3} -34`} stroke="#C1B8A5" strokeWidth="2.4" />)}
        <path d={`M-64 -35 ${Array.from({ length: 8 }, (_, i) => `Q${-64 + i * 16 + 8} -24 ${-64 + (i + 1) * 16} -35`).join(' ')} Z`} fill="#CFC7B6" />
        <path d="M0 -82 V-96" stroke={GOLD_SHADE} strokeWidth="1.6" />
        <path d="M0 -96 L14 -92 L0 -88 Z" fill="#B23A3E" />
        <circle cx="0" cy="-82" r="3" fill={GOLD_LIGHT} />
      </g>

      {/* the khunds, bringing the sand up from the river */}
      {[[250, 448, 0.3], [292, 440, 0.29], [212, 456, 0.31]].map(([x, y, s], i) => (
        <g key={i}>
          <Person pose={POSES.climb} x={x} y={y} s={s} fill="#22252B" />
          <Sack x={x - 8 * s} y={y - 82 * s} s={s * 1.15} a={-24} />
        </g>
      ))}

      {/* the people of both sides, watching */}
      {CROWD_L.map(([x, y, p], i) => <Person key={i} pose={POSES[p]} x={x} y={y} s={y > 436 ? 0.3 : 0.27} fill={y > 436 ? '#262930' : '#363940'} />)}
      {CROWD_R.map(([x, y, p], i) => <Person key={i} pose={POSES[p]} x={x} y={y} s={y > 436 ? 0.3 : 0.27} flip fill={y > 436 ? '#262930' : '#363940'} />)}

      {/* the two winnowers, and the sand turning to gold */}
      <Person pose={POSES.tip} x={548} y={452} s={0.62} fill="#1B1E24" />
      <Person pose={POSES.tip} x={652} y={452} s={0.62} flip fill="#1B1E24" />
      <Shuppa x={581} y={388} s={0.5} a={34} />
      <g transform="translate(619 388) scale(-1 1)">
        <Shuppa x={0} y={0} s={0.5} a={34} />
      </g>
      <path d="M591 396 Q597 412 598 432 L602 432 Q603 412 609 396 Z" fill="url(#kb-stream)" />
      {FALL.map((p, i) => <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} fill={p.gold ? GOLD_LIGHT : '#A39886'} />)}
      <path d="M520 460 Q566 424 600 420 Q634 424 680 460 Z" fill={GOLD} />
      {HEAP.map((c, i) => <circle key={i} cx={c.x.toFixed(1)} cy={c.y.toFixed(1)} r={c.r.toFixed(1)} fill={c.c} stroke={GOLD_SHADE} strokeWidth="0.6" />)}
      <Glint x={590} y={430} r={9} />
      <Glint x={624} y={444} r={6} />
      <Glint x={562} y={448} r={5} />
    </svg>
  );
}
