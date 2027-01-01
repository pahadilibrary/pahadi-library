import { fillDown, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';
import { Dhol, GOLD, GOLD_LIGHT, Nagara, Person, POSES, Ransingha } from '@/components/folklore/karn-maharaj/pieces';

/**
 * The two doors of the Contribute page, each drawn on a 600 × 450 canvas.
 * A story: dusk at a hill house, the fire lit in the courtyard, an elder
 * telling and the children listening. A song: morning on the terraces, the
 * women at the harvest, and the dhol resting on the wall.
 */

type ArtProps = { className?: string; title?: boolean };

/* ---------- A story, told by the fire ---------- */

const S_STARS = (() => {
  const r = seeded(7101);
  return Array.from({ length: 46 }, () => ({ x: r() * 600, y: r() * 150, r: 0.5 + r() * 1.1, o: 0.3 + r() * 0.6 }));
})();
const S_FAR = ridge([[0, 214], [90, 188], [170, 204], [260, 160], [350, 196], [440, 176], [520, 198], [600, 184]], 12, 5, 7103);
const S_MID = ridge([[0, 262], [110, 250], [220, 266], [330, 244], [440, 262], [600, 250]], 12, 4, 7105);
const S_SLOPE = ridge([[0, 300], [80, 296], [160, 306], [230, 318], [280, 330]], 10, 3, 7107);

/** Someone sitting on the ground, knees drawn up. Seat at (0, 0), about 52 tall */
function Sitter({ x, y, s = 1, fill = '#17161D', flip = false, lean = 0, cap = false, arm }: { x: number; y: number; s?: number; fill?: string; flip?: boolean; lean?: number; cap?: boolean; arm?: Pt }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={fill} stroke={fill} strokeLinecap="round" strokeLinejoin="round">
      <g transform={`rotate(${lean})`}>
        <path d="M-11 -38 Q-15 -20 -16 -4 L14 -4 Q13 -22 9 -38 Q0 -42 -11 -38 Z" strokeWidth="1" />
        <circle cx="0" cy="-47" r="8.5" stroke="none" />
        {cap ? <rect x="-8.5" y="-57.5" width="17" height="6" rx="1.5" stroke="none" /> : null}
        {arm ? <path d={`M7 -34 L${arm[0]} ${arm[1]}`} fill="none" strokeWidth="5.5" /> : <path d="M6 -34 Q14 -20 18 -12" fill="none" strokeWidth="5.5" />}
      </g>
      <path d="M-14 -4 Q6 -18 24 -6 Q26 0 20 1 L-14 1 Z" strokeWidth="1" />
    </g>
  );
}

export function StoryDoorArt({ className, title = true }: ArtProps) {
  const fire: Pt = [214, 386];
  return (
    <svg
      className={className}
      viewBox="0 0 600 450"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title ? 'Dusk at a hill house of stone and wood, its windows and doorway lit. In the courtyard a fire burns, and an elder in a cap sits beside it, one hand raised, telling a story to the children gathered round.' : undefined}
    >
      <defs>
        <linearGradient id="csd-sky" x1="0" y1="0" x2="0" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1B2140" />
          <stop offset="0.55" stopColor="#45395E" />
          <stop offset="0.88" stopColor="#B7705A" />
          <stop offset="1" stopColor="#DC9A62" />
        </linearGradient>
        <radialGradient id="csd-fire" cx={fire[0]} cy={fire[1]} r="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFC35C" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#F29A45" stopOpacity="0.28" />
          <stop offset="1" stopColor="#F29A45" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="csd-lit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD27A" />
          <stop offset="1" stopColor="#E99A48" />
        </linearGradient>
      </defs>

      <rect width="600" height="450" fill="url(#csd-sky)" />
      {S_STARS.map((s, i) => <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#F3EEDD" opacity={s.o.toFixed(2)} />)}
      <path d="M496 44 A22 22 0 1 0 518 76 A17 17 0 0 1 496 44 Z" fill="#F4E6C4" />
      <path d={fillDown(S_FAR, 450)} fill="#3A3A5C" />
      <path d={fillDown(S_MID, 450)} fill="#2A2B44" />
      <path d={fillDown(S_SLOPE, 450)} fill="#23243A" />
      <path d={trees(S_MID, 0, 250, 11, 14, 28, 7109)} fill="#1D1E31" />

      {/* the house: stone below, a wooden storey above, a slate roof */}
      <g>
        <path d="M466 206 q-10 -22 6 -40 q14 -16 2 -36" fill="none" stroke="#B6ADC0" strokeWidth="7" strokeLinecap="round" opacity="0.32" />
        <rect x="458" y="196" width="18" height="30" fill="#34364A" />
        <rect x="300" y="290" width="226" height="80" fill="#4B4957" />
        {[306, 322, 338, 354].map((y, i) => <path key={y} d={`M300 ${y} H526`} stroke="#3C3A47" strokeWidth="2" opacity={i % 2 ? 0.8 : 0.5} />)}
        <rect x="290" y="228" width="246" height="64" fill="#5E4330" />
        {Array.from({ length: 11 }, (_, i) => 298 + i * 22).map((x) => <path key={x} d={`M${x} 262 V292`} stroke="#4A3424" strokeWidth="3" />)}
        <path d="M290 262 H536" stroke="#7A5A3E" strokeWidth="4" />
        <path d="M276 232 L413 176 L550 232 Z" fill="#363A48" />
        {[192, 206, 220].map((y) => <path key={y} d={`M${413 - (y - 176) * 2.45} ${y} H${413 + (y - 176) * 2.45}`} stroke="#2C2F3B" strokeWidth="2" />)}
        <path d="M276 232 L413 176 L550 232" fill="none" stroke="#4A4E5E" strokeWidth="3" />
        {[330, 395, 460].map((x) => (
          <g key={x}>
            <rect x={x - 14} y="236" width="28" height="22" fill="url(#csd-lit)" />
            <path d={`M${x} 236 V258 M${x - 14} 247 H${x + 14}`} stroke="#5E4330" strokeWidth="2.4" />
          </g>
        ))}
        <rect x="396" y="318" width="38" height="52" fill="url(#csd-lit)" />
        <path d="M392 318 H438" stroke="#5E4330" strokeWidth="5" />
      </g>

      {/* the courtyard, and the fire's light on it */}
      <path d="M0 360 Q300 348 600 362 L600 450 L0 450 Z" fill="#2B2934" />
      {[[40, 376, 150], [190, 372, 160], [380, 374, 170], [70, 404, 180], [290, 402, 170], [480, 400, 140], [20, 432, 160], [220, 434, 190], [440, 432, 180]].map(([x, y, w], i) => (
        <path key={i} d={`M${x} ${y} h${w}`} stroke="#393644" strokeWidth="2" />
      ))}
      <rect width="600" height="450" fill="url(#csd-fire)" />

      {/* the fire */}
      <g>
        <path d={`M${fire[0] - 26} ${fire[1] + 8} L${fire[0] + 24} ${fire[1] - 2} M${fire[0] - 22} ${fire[1] - 2} L${fire[0] + 26} ${fire[1] + 8}`} stroke="#4A2E1C" strokeWidth="7" strokeLinecap="round" />
        <path d={`M${fire[0] - 18} ${fire[1] + 2} Q${fire[0] - 24} ${fire[1] - 24} ${fire[0] - 4} ${fire[1] - 46} Q${fire[0] - 2} ${fire[1] - 26} ${fire[0] + 6} ${fire[1] - 30} Q${fire[0] + 22} ${fire[1] - 16} ${fire[0] + 18} ${fire[1] + 2} Z`} fill="#F08A3C" />
        <path d={`M${fire[0] - 10} ${fire[1] + 2} Q${fire[0] - 12} ${fire[1] - 16} ${fire[0] - 1} ${fire[1] - 30} Q${fire[0] + 2} ${fire[1] - 14} ${fire[0] + 7} ${fire[1] - 16} Q${fire[0] + 14} ${fire[1] - 6} ${fire[0] + 10} ${fire[1] + 2} Z`} fill={GOLD_LIGHT} />
        {[[-8, -62, 2], [10, -74, 1.6], [2, -90, 1.2]].map(([dx, dy, r], i) => <circle key={i} cx={fire[0] + dx} cy={fire[1] + dy} r={r} fill={GOLD_LIGHT} />)}
      </g>

      {/* the elder, telling; the children, listening */}
      <Sitter x={128} y={398} s={1.18} cap lean={-4} arm={[26, -58]} />
      <Sitter x={282} y={400} s={0.9} flip lean={6} />
      <Sitter x={318} y={410} s={0.84} flip lean={2} />
      <Sitter x={252} y={424} s={0.86} flip lean={-6} />
      <Sitter x={172} y={430} s={0.8} lean={8} />

      {/* a deodar at the edge */}
      <g fill="#15161F">
        <rect x="38" y="230" width="8" height="140" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M42 ${150 + i * 30} L${10 - i * 3} ${196 + i * 32} L${74 + i * 3} ${196 + i * 32} Z`} />)}
      </g>
    </svg>
  );
}

/* ---------- A song, at the harvest ---------- */

const G_FAR = ridge([[0, 150], [80, 124], [170, 142], [250, 104], [330, 132], [420, 110], [510, 136], [600, 118]], 12, 5, 7201);
const TERRACES = [190, 222, 256, 292, 330, 370].map((y, i) =>
  ridge([[0, y + 14], [150, y + 4], [300, y], [450, y + 6], [600, y + 16]], 12, 2.5, 7203 + i),
);
const T_FILL = ['#A9B36B', '#C9B45B', '#9DAE63', '#D1BA5E', '#A4B067', '#C7B25A'];
const BIRDS: [number, number, number][] = [[372, 86, 1], [394, 74, 0.8], [350, 98, 0.7], [414, 92, 0.6]];

export function SongDoorArt({ className, title = true }: ArtProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 450"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title ? 'Morning over terraced fields of green and ripe gold. Two women work at the harvest on the terraces, a walnut tree stands at the edge, and on the stone wall in front rest a dhol, a damau and a curved horn on a red cloth.' : undefined}
    >
      <defs>
        <linearGradient id="csg-sky" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#B9CEDC" />
          <stop offset="1" stopColor="#F4E4BE" />
        </linearGradient>
        <radialGradient id="csg-sun" cx="470" cy="118" r="150" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE7A6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFE7A6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="450" fill="url(#csg-sky)" />
      <rect width="600" height="450" fill="url(#csg-sun)" />
      <circle cx="470" cy="118" r="30" fill="#FFF0C4" />
      <path d={fillDown(G_FAR, 450)} fill="#A3B2BE" />
      {BIRDS.map(([x, y, s], i) => <path key={i} d={`M${x - 8 * s} ${y - 3 * s} Q${x - 3 * s} ${y - 6 * s} ${x} ${y} Q${x + 3 * s} ${y - 6 * s} ${x + 8 * s} ${y - 3 * s}`} fill="none" stroke="#4E5A63" strokeWidth="1.8" strokeLinecap="round" />)}

      {/* the terraces, each with its stone riser */}
      {TERRACES.map((t, i) => (
        <g key={i}>
          <path d={fillDown(t, 450)} fill={T_FILL[i]} />
          <path d={`M${t.map(([x, y]) => `${x} ${y}`).join(' L')}`} fill="none" stroke="#7E7056" strokeWidth={3 + i * 0.7} opacity="0.8" />
        </g>
      ))}

      {/* the women at the harvest */}
      <Person pose={POSES.lift} x={232} y={yAt(TERRACES[2], 232) + 30} s={0.34} cap={false} fill="#5A2F3A" />
      <Person pose={POSES.stand} x={290} y={yAt(TERRACES[2], 290) + 32} s={0.34} cap={false} flip fill="#2F3C55" />
      <path d={`M286 ${yAt(TERRACES[2], 290) - 4} q6 -14 14 -10`} fill="none" stroke="#2F3C55" strokeWidth="2.4" />
      {[[206, 0], [214, 4], [266, 2], [318, 0]].map(([x, d], i) => (
        <path key={i} d={`M${x} ${yAt(TERRACES[2], x) + 32 + d} l-4 -14 M${x + 4} ${yAt(TERRACES[2], x) + 32 + d} l2 -15 M${x + 8} ${yAt(TERRACES[2], x) + 32 + d} l6 -12`} stroke="#B39A45" strokeWidth="2" strokeLinecap="round" />
      ))}

      {/* a walnut tree */}
      <g>
        <path d="M92 330 Q96 280 88 236 M90 268 Q70 252 60 232 M92 254 Q112 238 124 220" fill="none" stroke="#5A4634" strokeWidth="8" strokeLinecap="round" />
        {[[88, 206, 44], [54, 222, 30], [126, 214, 32], [70, 190, 28], [110, 186, 30]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#5F7A4A' : '#6C8753'} />)}
      </g>

      {/* the wall in front, a red cloth, and the drums resting on it */}
      <path d="M0 396 Q300 386 600 398 L600 450 L0 450 Z" fill="#8C8170" />
      {[[20, 410, 70], [110, 406, 80], [212, 404, 60], [300, 406, 90], [412, 408, 70], [500, 410, 84], [60, 430, 90], [176, 428, 80], [280, 430, 100], [404, 430, 90], [520, 432, 70]].map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height="16" rx="5" fill={i % 3 ? '#9A8F7D' : '#A49985'} />
      ))}
      <path d="M300 392 Q380 380 520 392 L530 410 Q420 404 294 412 Z" fill="#A8343A" />
      <path d="M300 392 Q380 380 520 392" fill="none" stroke={GOLD} strokeWidth="2.4" />
      <Ransingha x={150} y={392} s={0.84} a={-2} />
      <Dhol x={404} y={352} s={0.74} a={-6} />
      <Nagara x={496} y={368} s={0.78} />
    </svg>
  );
}
