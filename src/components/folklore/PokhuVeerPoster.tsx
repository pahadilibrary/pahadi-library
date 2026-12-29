import { CoverTitle } from '@/components/covers/shared';
import { fillDown, ridge, seeded, trees, yAt } from '@/lib/landscape';

/**
 * Poster — Pokhu Veer.
 * The Pokhu Devta Temple at Naitwar on a clear morning, drawn from photographs:
 * golden carved wood under a silver roof, a fringe of golden wooden pendants
 * along every eave, the arched doorway painted red, green and gold with two
 * bells hanging in it, a lion on a white plinth either side, and the tiered
 * tower behind with its golden umbrella and spire. Behind it, the forested
 * hill with the morning mist caught on it.
 */

const S = 600;
const rng = seeded(4407);

const HILL = ridge([[0, 330], [90, 312], [180, 286], [270, 246], [360, 196], [440, 158], [520, 140], [600, 150]], 12, 5, 4409);
const HILL_NEAR = ridge([[0, 388], [70, 370], [150, 380], [230, 400], [300, 420]], 10, 3, 4411);
const HILL_NEAR_R = ridge([[380, 430], [450, 398], [520, 380], [600, 372]], 10, 3, 4413);

const GOLD = '#D9A53A';
const GOLD_LIGHT = '#EDC765';
const GOLD_SHADE = '#B07F24';
const GOLD_DEEP = '#7E5614';
const SILVER = '#E9EAE6';
const SILVER_SHADE = '#C4C8C7';
const RED = '#B8323A';
const GREEN = '#3F8A4C';
const BLUE = '#3A5E9A';

/* the gable: apex, and the two eave ends */
const APEX: [number, number] = [262, 250];
const EAVE_L: [number, number] = [70, 344];
const EAVE_R: [number, number] = [454, 344];

/* golden pendants along a line, from a to b */
function fringe(a: [number, number], b: [number, number], n: number, len: number, key: string) {
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    const x = a[0] + (b[0] - a[0]) * t;
    const y = a[1] + (b[1] - a[1]) * t;
    const l = len * (i % 2 ? 0.78 : 1);
    return (
      <g key={`${key}${i}`}>
        <path d={`M${x.toFixed(1)} ${y.toFixed(1)} V${(y + l).toFixed(1)}`} stroke={GOLD_SHADE} strokeWidth="1.5" />
        <ellipse cx={x.toFixed(1)} cy={(y + l + 1.6).toFixed(1)} rx="1.7" ry="2.4" fill={GOLD_LIGHT} />
      </g>
    );
  });
}

/* a lion on a white plinth, facing out from the door */
function Lion({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 452)${flip ? ' scale(-1 1)' : ''}`}>
      <rect x="-26" y="0" width="52" height="24" fill="#F2F0EA" />
      <rect x="-26" y="0" width="52" height="3" fill="#D9D5CB" />
      <path d="M-20 8 h40 M-20 16 h40" stroke="#D7C9A8" strokeWidth="1" strokeDasharray="3 4" />
      {/* legs */}
      <path d="M-16 0 V-14 M-9 0 V-14 M9 0 V-15 M15 0 V-15" stroke="#E2C3B2" strokeWidth="4.6" strokeLinecap="round" />
      {/* body */}
      <path d="M-20 -12 Q-22 -26 -8 -27 L10 -28 Q18 -28 19 -18 L18 -11 Q0 -8 -20 -12 Z" fill="#EBCFBF" />
      {/* tail */}
      <path d="M-20 -20 Q-30 -24 -28 -34" fill="none" stroke="#E2C3B2" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="-28" cy="-35" r="2.6" fill="#8A5A38" />
      {/* mane and face */}
      <path d="M8 -24 Q4 -42 18 -46 Q32 -46 32 -30 Q30 -18 18 -16 Q10 -16 8 -24 Z" fill="#8E5E3C" />
      <path d="M22 -40 Q31 -39 31 -30 Q30 -23 23 -23 Q19 -27 22 -40 Z" fill="#EBCFBF" />
      <circle cx="27" cy="-34" r="1.1" fill="#3A2418" />
      <path d="M29 -27 q1.6 0.6 2 -1" fill="none" stroke="#7A4A30" strokeWidth="0.9" />
    </g>
  );
}

/* a temple bell on its chain */
function Bell({ x, y, top }: { x: number; y: number; top: number }) {
  return (
    <g>
      <path d={`M${x} ${top} V${y - 8}`} stroke="#9A9A92" strokeWidth="1.2" strokeDasharray="2 1.6" />
      <path d={`M${x} ${y - 8} Q${x - 7} ${y - 7} ${x - 7.5} ${y + 2} L${x - 9} ${y + 6} H${x + 9} L${x + 7.5} ${y + 2} Q${x + 7} ${y - 7} ${x} ${y - 8} Z`} fill="#C8963A" />
      <path d={`M${x - 4} ${y - 4} Q${x - 5} ${y} ${x - 5.6} ${y + 4}`} fill="none" stroke="#E8C474" strokeWidth="1.2" />
      <circle cx={x} cy={y + 8.4} r="1.8" fill="#8E6420" />
    </g>
  );
}

export default function PokhuVeerPoster({ className, title = true }: { className?: string; title?: boolean }) {
  const forest = trees(HILL, 0, 600, 9, 9, 16, 4415);
  const forestNear = trees(HILL_NEAR, 0, 300, 8, 12, 22, 4417);
  const forestNearR = trees(HILL_NEAR_R, 380, 600, 8, 12, 22, 4419);
  const pines = Array.from({ length: 14 }, () => {
    const x = 470 + rng() * 130;
    return { x, y: yAt(HILL_NEAR_R, x) + 8 + rng() * 26, h: 26 + rng() * 22 };
  });

  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title ? 'Pokhu Veer: the golden wooden temple of Pokhu Devta at Naitwar, with its silver roof, tiered tower and painted arched doorway, below a forested hill.' : undefined}
    >
      <defs>
        <linearGradient id="pvp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BBD0DE" />
          <stop offset="0.55" stopColor="#DCE5E8" />
          <stop offset="1" stopColor="#EFF0EA" />
        </linearGradient>
        <linearGradient id="pvp-mist" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="0.75" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pvp-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={GOLD_LIGHT} />
          <stop offset="0.5" stopColor={GOLD} />
          <stop offset="1" stopColor={GOLD_SHADE} />
        </linearGradient>
        <linearGradient id="pvp-cone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F6F6F3" />
          <stop offset="0.6" stopColor={SILVER} />
          <stop offset="1" stopColor={SILVER_SHADE} />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#pvp-sky)" />

      {/* the forested hill behind, and the morning mist on it */}
      <path d={fillDown(HILL, S)} fill="#7D9682" />
      <path d={forest} fill="#6A8570" />
      <path d="M180 262 Q300 236 420 250 Q520 258 600 236 L600 268 Q500 290 400 278 Q300 270 180 290 Z" fill="url(#pvp-mist)" />
      <path d={fillDown(HILL_NEAR, S)} fill="#5E7A63" />
      <path d={forestNear} fill="#4E6A55" />
      <path d={fillDown(HILL_NEAR_R, S)} fill="#5E7A63" />
      <path d={forestNearR} fill="#4E6A55" />
      {pines.map((p, i) => (
        <path key={`pn${i}`} d={`M${p.x.toFixed(1)} ${(p.y - p.h).toFixed(1)} L${(p.x + p.h * 0.26).toFixed(1)} ${p.y.toFixed(1)} L${(p.x - p.h * 0.26).toFixed(1)} ${p.y.toFixed(1)} Z`} fill="#3E5A46" />
      ))}

      {/* the stone courtyard */}
      <rect x="0" y="474" width={S} height={S - 474} fill="#CFCCC4" />
      <path d="M0 492 H600 M0 540 H600 M0 568 H600 M60 516 L48 600 M150 516 L144 600 M262 516 V600 M374 516 L380 600 M470 516 L482 600 M560 516 L576 600 M30 474 L26 492 M520 474 L524 492" stroke="#BDB9B0" strokeWidth="1.4" />
      <path d="M0 516 H600" stroke="#BDB9B0" strokeWidth="1.4" />

      {/* ---------- the tower, behind the gable ---------- */}
      <g transform="translate(396 0)">
        {/* the tower's wooden body, rising from behind the gable */}
        <rect x="-62" y="298" width="124" height="52" fill={GOLD_SHADE} />
        {[-50, -30, -10, 10, 30, 50].map((x) => <rect key={`tb${x}`} x={x - 1} y="306" width="2.4" height="44" fill={GOLD_DEEP} opacity="0.6" />)}
        {/* lower roof tier */}
        <path d="M-74 300 L-56 270 H56 L74 300 Z" fill="url(#pvp-cone)" />
        <path d="M-74 300 H74" stroke={GOLD} strokeWidth="4" />
        {fringe([-72, 302], [72, 302], 26, 8, 'lt')}
        {/* the drum, with its painted panels */}
        <rect x="-48" y="206" width="96" height="64" fill={GOLD} />
        <rect x="-48" y="206" width="96" height="6" fill={GOLD_LIGHT} />
        {[-40, -20, 0, 20].map((x, i) => (
          <g key={`pnl${x}`}>
            <path d={`M${x + 2} 266 V226 Q${x + 9} 216 ${x + 16} 226 V266 Z`} fill={[BLUE, '#C9483E', BLUE, '#C9483E'][i]} />
            <circle cx={x + 9} cy="236" r="3.4" fill="#F0D7A8" />
            <path d={`M${x + 5} 262 Q${x + 9} 244 ${x + 13} 262 Z`} fill={['#E0B04A', '#E9D27A', '#E0B04A', '#E9D27A'][i]} />
          </g>
        ))}
        {[-48, -28, -8, 12, 32, 46].map((x) => <rect key={`col${x}`} x={x} y="212" width="2.4" height="58" fill={GOLD_SHADE} />)}
        {/* the silver cone and its golden rim */}
        <path d="M-82 214 Q-40 176 0 160 Q40 176 82 214 Z" fill="url(#pvp-cone)" />
        <path d="M-60 196 Q-30 176 0 164 M-34 205 Q-16 182 0 166 M60 196 Q30 176 0 164 M34 205 Q16 182 0 166 M0 166 V214" stroke="#C9CDCC" strokeWidth="1" fill="none" />
        <path d="M-84 214 H84" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
        {fringe([-82, 217], [82, 217], 30, 9, 'tf')}
        {/* the neck, the golden umbrella and the spire */}
        <rect x="-8" y="140" width="16" height="22" fill={GOLD_SHADE} />
        <ellipse cx="0" cy="150" rx="13" ry="5" fill={GOLD} />
        <path d="M-40 140 Q-18 116 0 112 Q18 116 40 140 Z" fill={GOLD} />
        <path d="M-40 140 Q-18 116 0 112 Q18 116 40 140" fill="none" stroke={GOLD_LIGHT} strokeWidth="1.4" />
        <path d="M-24 132 Q-10 118 0 114 M24 132 Q10 118 0 114" stroke={GOLD_SHADE} strokeWidth="1" fill="none" />
        {fringe([-40, 141], [40, 141], 18, 7, 'uf')}
        <ellipse cx="0" cy="108" rx="7" ry="4" fill={GOLD_LIGHT} />
        <ellipse cx="0" cy="98" rx="5" ry="5" fill={GOLD} />
        <ellipse cx="0" cy="88" rx="4" ry="3" fill={GOLD_LIGHT} />
        <ellipse cx="0" cy="80" rx="3.4" ry="4" fill={GOLD} />
        <path d="M-2 76 L0 56 L2 76 Z" fill={GOLD_LIGHT} />
      </g>

      {/* ---------- the temple ---------- */}
      {/* plinth and steps */}
      <rect x="64" y="474" width="400" height="22" fill="#E6E2D8" />
      <rect x="64" y="474" width="400" height="4" fill="#CFC9BB" />
      <rect x="216" y="496" width="92" height="10" fill="#DCD7CA" />
      <rect x="206" y="506" width="112" height="10" fill="#D3CDBF" />

      {/* the facade */}
      <rect x="80" y="344" width="364" height="130" fill={GOLD} />
      <rect x="80" y="344" width="364" height="10" fill={GOLD_SHADE} />
      {/* the inner wall behind the verandah, with its painted panels */}
      <rect x="96" y="362" width="112" height="70" fill={GOLD_SHADE} />
      <rect x="316" y="362" width="112" height="70" fill={GOLD_SHADE} />
      <rect x="104" y="372" width="96" height="10" fill={GOLD_LIGHT} opacity="0.5" />
      <rect x="324" y="372" width="96" height="10" fill={GOLD_LIGHT} opacity="0.5" />
      {[[112, RED], [130, GREEN], [148, BLUE], [166, RED], [184, GREEN]].map(([x, c]) => (
        <rect key={`lp${x}`} x={x as number} y="390" width="14" height="22" fill={c as string} />
      ))}
      {[[330, GREEN], [348, RED], [366, BLUE], [384, GREEN], [402, RED]].map(([x, c]) => (
        <rect key={`rp${x}`} x={x as number} y="390" width="14" height="22" fill={c as string} />
      ))}
      {/* the verandah rails and their turned balusters */}
      {[[92, 214], [312, 436]].map(([a, b]) => (
        <g key={`bal${a}`}>
          <rect x={a} y="430" width={b - a} height="6" fill={GOLD_LIGHT} />
          <rect x={a} y="466" width={b - a} height="8" fill={GOLD_SHADE} />
          {Array.from({ length: Math.floor((b - a) / 9) }, (_, i) => (
            <path key={i} d={`M${a + 5 + i * 9} 436 V466`} stroke={GOLD_DEEP} strokeWidth="3.6" strokeDasharray="5 2 7 2 6" />
          ))}
        </g>
      ))}
      {/* the carved pillars */}
      {[84, 204, 310, 430].map((x) => (
        <g key={`pil${x}`}>
          <rect x={x} y="352" width="12" height="122" fill="url(#pvp-gold)" />
          {[364, 384, 404, 424, 444].map((y) => <rect key={y} x={x - 1.5} y={y} width="15" height="4" fill={GOLD_LIGHT} />)}
          <rect x={x - 4} y="352" width="20" height="8" fill={GOLD_LIGHT} />
        </g>
      ))}

      {/* the arched doorway, painted red, green and gold, in a silver frame */}
      <g transform="translate(262 474)">
        <path d="M-50 0 V-82 A50 50 0 0 1 50 -82 V0 Z" fill="#E4E4DE" />
        <path d="M-44 0 V-82 A44 44 0 0 1 44 -82 V0 Z" fill={GREEN} />
        <path d="M-44 0 V-40 H-36 V0 Z M36 0 V-40 H44 V0 Z" fill={RED} />
        {[-70, -56].map((y) => (
          <g key={`fl${y}`}>
            <circle cx="-40" cy={y} r="3" fill={RED} />
            <circle cx="40" cy={y} r="3" fill={RED} />
          </g>
        ))}
        {[-150, -120, -90, -60, -30].map((a) => {
          const rad = (a * Math.PI) / 180;
          return <circle key={`af${a}`} cx={(40 * Math.cos(rad)).toFixed(1)} cy={(-82 + 40 * Math.sin(rad)).toFixed(1)} r="3.6" fill={RED} />;
        })}
        <path d="M-35 0 V-82 A35 35 0 0 1 35 -82 V0 Z" fill="#E9C85C" />
        {[-74, -60, -46, -32, -18].map((y) => (
          <g key={`fg${y}`}>
            <circle cx="-31" cy={y} r="2.6" fill="#5A7EB0" />
            <circle cx="31" cy={y} r="2.6" fill="#C4524A" />
          </g>
        ))}
        <path d="M-27 0 V-82 A27 27 0 0 1 27 -82 V0 Z" fill="#3B2A20" />
        {/* the golden inner door */}
        <rect x="-16" y="-62" width="32" height="62" fill={GOLD_SHADE} />
        <rect x="-13" y="-58" width="12" height="56" fill={GOLD} />
        <rect x="1" y="-58" width="12" height="56" fill={GOLD} />
        <rect x="-10" y="-50" width="6" height="10" fill={GOLD_LIGHT} />
        <rect x="4" y="-50" width="6" height="10" fill={GOLD_LIGHT} />
        <rect x="-7" y="-14" width="14" height="10" fill="#E8C060" />
        <path d="M-5 -9 h10" stroke={RED} strokeWidth="1.4" />
        <Bell x={-9} y={-82} top={-130} />
        <Bell x={14} y={-66} top={-130} />
      </g>

      {/* the lions */}
      <Lion x={150} />
      <Lion x={374} flip />

      {/* ---------- the gable ---------- */}
      {/* the carved gable end */}
      <path d={`M${EAVE_L[0] + 20} ${EAVE_L[1]} L${APEX[0]} ${APEX[1] + 12} L${EAVE_R[0] - 20} ${EAVE_R[1]} Z`} fill={GOLD_SHADE} />
      <path d={`M${EAVE_L[0] + 54} ${EAVE_L[1] - 4} L${APEX[0]} ${APEX[1] + 34} L${EAVE_R[0] - 54} ${EAVE_R[1] - 4} Z`} fill={GOLD} />
      {Array.from({ length: 15 }, (_, i) => {
        const x = 136 + i * 18;
        const top = APEX[1] + 34 + Math.abs(x - APEX[0]) * (82 / 154);
        return <path key={`gl${i}`} d={`M${x} ${Math.min(top + 3, 338).toFixed(1)} V338`} stroke={GOLD_SHADE} strokeWidth="2.4" />;
      })}
      <circle cx={APEX[0]} cy="304" r="13" fill={GOLD_LIGHT} />
      <circle cx={APEX[0]} cy="304" r="8" fill={RED} />
      <circle cx={APEX[0]} cy="304" r="3.4" fill={GOLD_LIGHT} />
      {/* the beam under the gable, with its fringe */}
      <rect x="70" y="338" width="384" height="10" fill={GOLD_LIGHT} />
      <rect x="70" y="346" width="384" height="3" fill={GOLD_DEEP} />
      {fringe([74, 349], [450, 349], 54, 11, 'bf')}
      {/* the silver roof edge and the carved golden bargeboards */}
      <path d={`M${EAVE_L[0] - 14} ${EAVE_L[1] + 2} L${APEX[0]} ${APEX[1] - 8} L${EAVE_R[0] + 14} ${EAVE_R[1] + 2}`} fill="none" stroke={SILVER} strokeWidth="9" strokeLinejoin="miter" />
      <path d={`M${EAVE_L[0] - 6} ${EAVE_L[1] + 4} L${APEX[0]} ${APEX[1] + 2} L${EAVE_R[0] + 6} ${EAVE_R[1] + 4}`} fill="none" stroke={GOLD} strokeWidth="11" strokeLinejoin="miter" />
      <path d={`M${EAVE_L[0] - 4} ${EAVE_L[1] + 10} L${APEX[0]} ${APEX[1] + 9} L${EAVE_R[0] + 4} ${EAVE_R[1] + 10}`} fill="none" stroke={GOLD_DEEP} strokeWidth="1.6" />
      {fringe([EAVE_L[0] - 2, EAVE_L[1] + 10], [APEX[0] - 6, APEX[1] + 12], 26, 10, 'lf')}
      {fringe([APEX[0] + 6, APEX[1] + 12], [EAVE_R[0] + 2, EAVE_R[1] + 10], 26, 10, 'rf')}
      {/* the golden finial over the gable */}
      <path d={`M${APEX[0] - 5} ${APEX[1] - 10} Q${APEX[0]} ${APEX[1] - 34} ${APEX[0] + 5} ${APEX[1] - 10} Z`} fill={GOLD} />
      <circle cx={APEX[0]} cy={APEX[1] - 30} r="4" fill={GOLD_LIGHT} />


      <CoverTitle lines={['Pokhu Veer']} overline="RAWAIN REGION" color="#1E2A30" overlineColor="#3D586B" />
    </svg>
  );
}
