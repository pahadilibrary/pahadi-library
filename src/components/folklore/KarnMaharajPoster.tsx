import { CoverTitle } from '@/components/covers/shared';
import { fillDown, ridge, seeded, trees, yAt } from '@/lib/landscape';
import { GOLD, GOLD_LIGHT, GOLD_PALE, GOLD_SHADE, Glint, House, Person, POSES, Shuppa } from './karn-maharaj/pieces';

/**
 * Poster — The Battle of the Gods: Karn Maharaj and Chalda Mahasu Maharaj, for the folklore index.
 * A man tips a shuppa of Tons sand, and where it falls it turns to gold;
 * the heap shines, and Aura (Devjani) sits on the hill behind.
 * Drawn in colour on a 600 × 600 canvas.
 */

const S = 600;

const FAR = ridge([[0, 300], [90, 276], [190, 292], [290, 256], [390, 284], [480, 262], [600, 280]], 10, 4, 5201);
const MID = ridge([[0, 352], [120, 340], [240, 354], [360, 336], [480, 350], [600, 340]], 10, 3, 5203);
const HILL = ridge([[0, 384], [70, 372], [140, 380], [210, 400], [280, 428], [340, 460], [400, 500]], 10, 3, 5205);
const HOUSES: [number, number, number, number][] = [[28, 22, 40, 28], [70, 18, 44, 30], [114, 22, 40, 28], [156, 30, 42, 28], [48, 50, 42, 30], [92, 50, 40, 28], [136, 56, 42, 30]];
const RAYS = Array.from({ length: 16 }, (_, i) => Math.PI + (i / 15) * Math.PI);
const HEAP = (() => {
  const r = seeded(5207);
  const out: { x: number; y: number; r: number; c: string }[] = [];
  for (let i = 0; i < 120; i++) {
    const t = r();
    out.push({ x: 262 + (r() - 0.5) * 250 * (1 - t * 0.72), y: 572 - t * 74 + r() * 6, r: 6 + r() * 5, c: r() > 0.45 ? GOLD : GOLD_LIGHT });
  }
  return out.sort((a, b) => a.y - b.y);
})();
const FALL = (() => {
  const r = seeded(5209);
  return Array.from({ length: 60 }, () => {
    const y = 380 + r() * 116;
    const k = (y - 380) / 116;
    return { x: 264 + (r() - 0.5) * (14 + k * 56), y, r: 1.8 + r() * 2.4 + k * 2, gold: r() < k * 1.3 };
  });
})();

export default function KarnMaharajPoster({ className, title = true }: { className?: string; title?: boolean }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title ? 'The Battle of the Gods, Karn Maharaj and Chalda Mahasu Maharaj: a man tips a winnowing basket of river sand, and as it falls it turns to gold, piling into a shining heap, with the village of Aura (Devjani) on the hill behind.' : undefined}
    >
      <defs>
        <linearGradient id="kmp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9D4DA" />
          <stop offset="0.6" stopColor="#E9E3D3" />
          <stop offset="1" stopColor="#F3EBD8" />
        </linearGradient>
        <radialGradient id="kmp-shine" cx="262" cy="540" r="380" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFD970" stopOpacity="0.8" />
          <stop offset="0.35" stopColor="#F2C45A" stopOpacity="0.3" />
          <stop offset="1" stopColor="#F2C45A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kmp-stream" x1="0" y1="372" x2="0" y2="496" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A89C86" />
          <stop offset="0.5" stopColor="#CDB57A" />
          <stop offset="1" stopColor={GOLD_LIGHT} />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#kmp-sky)" />
      <path d={fillDown(FAR, S)} fill="#A9B3B9" />
      <path d={fillDown(MID, S)} fill="#8F9D98" />
      <path d={fillDown(HILL, S)} fill="#76877C" />
      <path d={trees(HILL, 180, 400, 9, 12, 22, 5211)} fill="#5C6D62" />
      {HOUSES.map(([x, dy, w, h], i) => <House key={i} x={x} y={yAt(HILL, x) + dy} w={w} h={h} />)}

      {/* the meadow, and the light of the gold across it */}
      <path d="M0 520 Q300 506 600 516 L600 600 L0 600 Z" fill="#BDB197" />
      {RAYS.map((a, i) => {
        const w = 0.04;
        const R = 700;
        return <path key={i} d={`M262 540 L${(262 + Math.cos(a - w) * R).toFixed(0)} ${(540 + Math.sin(a - w) * R).toFixed(0)} L${(262 + Math.cos(a + w) * R).toFixed(0)} ${(540 + Math.sin(a + w) * R).toFixed(0)} Z`} fill={GOLD_PALE} opacity="0.22" />;
      })}
      <rect width={S} height={S} fill="url(#kmp-shine)" />

      {/* the man and his shuppa */}
      <Person pose={POSES.tip} x={452} y={584} s={2.5} flip fill="#2B3242" />
      <g transform="translate(318 326) scale(-1 1)">
        <Shuppa x={0} y={0} s={1.98} a={34} />
      </g>

      {/* the sand, falling, and turning to gold */}
      <path d="M248 368 Q260 420 262 496 L268 496 Q270 420 286 378 Z" fill="url(#kmp-stream)" />
      {FALL.map((p, i) => <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} fill={p.gold ? GOLD_LIGHT : '#A89C86'} />)}
      <path d="M130 580 Q200 500 262 494 Q324 500 394 580 Z" fill={GOLD} />
      {HEAP.map((c, i) => <circle key={i} cx={c.x.toFixed(1)} cy={c.y.toFixed(1)} r={c.r.toFixed(1)} fill={c.c} stroke={GOLD_SHADE} strokeWidth="1" />)}
      <Glint x={250} y={510} r={16} />
      <Glint x={310} y={534} r={10} />
      <Glint x={196} y={548} r={9} />
      <Glint x={350} y={560} r={7} />

      <CoverTitle lines={['Battle of the Gods']} overline="RAWAIN REGION" color="#26252B" overlineColor="#7A5A1E" />
    </svg>
  );
}
