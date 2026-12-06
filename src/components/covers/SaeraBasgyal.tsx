import { fillDown, peakDetail, polygon, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Saera basgyal.
 * A spring morning in Chait. She stays behind in her stone courtyard, pounding
 * grain in the okhli, a winnowing basket beside her, her saree faded and patched.
 * Across the valley, couples walk up the path to the kauthig on the far ridge.
 * A ghughuti sits on the courtyard wall.
 */

const FAR: Pt[] = [[0, 242], [70, 208], [140, 232], [210, 188], [280, 230], [350, 202], [420, 228], [490, 182], [550, 222], [600, 208]];
const FAR_PEAKS = [1, 3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.4));
const MID = ridge([[0, 288], [100, 272], [200, 290], [300, 270], [400, 286], [500, 268], [600, 282]], 12, 4, 101);

/* the ridge where the fair is */
const FAIR = ridge([[230, 430], [300, 372], [380, 344], [470, 326], [540, 322], [600, 330]], 12, 2.5, 103);
const FAIR_PATH = polygon([...FAIR, [600, 440], [230, 440]]);

const rng = seeded(107);
const BODY_COLORS = ['#C2395B', '#E2B252', '#3E7CB1', '#2E8B57', '#E9E4D8', '#8E3B78', '#D9822B'];
const SKIN = ['#ECCBAE', '#D9A982', '#B07A55', '#E3BC98'];

/* the crowd at the fair */
const CROWD = Array.from({ length: 26 }, () => {
  const x = 462 + rng() * 112;
  const y = yAt(FAIR, x) + 3 + rng() * 12;
  return { x, y, body: BODY_COLORS[Math.floor(rng() * BODY_COLORS.length)], skin: SKIN[Math.floor(rng() * SKIN.length)] };
});

/* couples walking up to the fair, smaller as they go */
const COUPLES = [
  [282, 404, 1.0], [330, 386, 0.92], [374, 367, 0.84], [414, 351, 0.76], [447, 339, 0.68],
].map(([x, y, s], i) => ({
  x, y, s,
  a: BODY_COLORS[(i * 2) % BODY_COLORS.length],
  b: i % 2 ? '#E9E4D8' : '#2F3B4A',
  skinA: SKIN[i % SKIN.length],
  skinB: SKIN[(i + 2) % SKIN.length],
}));

function Walker({ x, y, s, body, skin }: { x: number; y: number; s: number; body: string; skin: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2.2" y="-11" width="4.4" height="11" rx="1" fill={body} />
      <circle cx="0" cy="-13.5" r="2.4" fill={skin} />
    </g>
  );
}

const GRAIN = Array.from({ length: 24 }, () => ({ x: 238 + rng() * 56, y: 556 + rng() * 16 }));
const BASKET_GRAIN = Array.from({ length: 30 }, () => ({ x: 340 + rng() * 52, y: 564 + rng() * 22 }));

export default function SaeraBasgyalCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Saera basgyal: on a spring morning a woman pounds grain alone in her courtyard while, across the valley, couples walk up to a village fair"
    >
      <defs>
        <linearGradient id="sb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C7D8E4" />
          <stop offset="0.55" stopColor="#EEE9DC" />
          <stop offset="1" stopColor="#F2E2C4" />
        </linearGradient>
        <radialGradient id="sb-glow">
          <stop offset="0" stopColor="#FFF6DE" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF6DE" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sb-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF0EA" stopOpacity="0" />
          <stop offset="0.5" stopColor="#EEF0EA" stopOpacity="0.75" />
          <stop offset="1" stopColor="#EEF0EA" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#sb-sky)" />
      <circle cx="500" cy="118" r="90" fill="url(#sb-glow)" />
      <circle cx="500" cy="118" r="24" fill="#FFF6DE" />

      {/* the snows */}
      <path d={fillDown(FAR, S)} fill="#B7C3CD" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#9DACB9" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FFFFFF" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#DCE4EB" />)}
      <rect x="0" y="212" width={S} height="90" fill="url(#sb-mist)" />
      <path d={fillDown(MID, S)} fill="#93A5B3" />
      <path d={trees(MID, 0, S, 8, 5, 11, 9)} fill="#93A5B3" />
      <rect x="0" y="272" width={S} height="70" fill="url(#sb-mist)" />

      {/* the fair ridge: temple, flags, swing, crowd */}
      <path d={FAIR_PATH} fill="#92A97F" />
      <path d={trees(FAIR, 236, 430, 10, 8, 15, 11)} fill="#7D9669" />
      <g transform="translate(330 380)">
        <path d="M0 0 L0 -18" stroke="#5A4535" strokeWidth="3" strokeLinecap="round" />
        <circle cx="-6" cy="-22" r="8" fill="#3D6247" />
        <circle cx="6" cy="-24" r="9" fill="#34573F" />
        <circle cx="0" cy="-30" r="8" fill="#3D6247" />
        <circle cx="-5" cy="-26" r="2.2" fill="#C2283A" />
        <circle cx="5" cy="-30" r="2.2" fill="#D9434F" />
        <circle cx="8" cy="-21" r="2.2" fill="#C2283A" />
        <circle cx="-1" cy="-34" r="2" fill="#B21F31" />
      </g>
      <g transform={`translate(505 ${yAt(FAIR, 505) + 2})`}>
        <rect x="-10" y="-14" width="20" height="14" fill="#E2DBCB" />
        <rect x="-3" y="-9" width="6" height="9" fill="#6B4A2E" />
        <path d="M-14 -14 L0 -24 L14 -14 Z" fill="#5B6970" />
        <path d="M-9 -22 L0 -31 L9 -22 Z" fill="#5B6970" />
        <path d="M0 -31 L0 -37" stroke="#C9A24A" strokeWidth="1.5" />
      </g>
      {[[478, '#C2283A'], [532, '#E2B252'], [552, '#C2283A'], [470, '#F4EFE4']].map(([x, c], i) => {
        const base = yAt(FAIR, x as number) + 4;
        return (
          <g key={`fl${i}`}>
            <path d={`M${x} ${base} L${x} ${base - 32}`} stroke="#6B4A2E" strokeWidth="1.3" />
            <path d={`M${x} ${base - 32} L${(x as number) + 11} ${base - 28} L${x} ${base - 24} Z`} fill={c as string} />
          </g>
        );
      })}
      <g transform={`translate(566 ${yAt(FAIR, 566) + 4})`}>
        <path d="M-9 0 L-4 -24 M9 0 L4 -24 M-6 -24 L6 -24" stroke="#6B4A2E" strokeWidth="1.6" fill="none" />
        <path d="M-2 -24 L-3 -10 M2 -24 L3 -10" stroke="#8C7552" strokeWidth="0.9" />
        <rect x="-4" y="-10" width="8" height="2" fill="#6B4A2E" />
      </g>
      {CROWD.map((p, i) => <Walker key={`cr${i}`} x={p.x} y={p.y} s={0.62} body={p.body} skin={p.skin} />)}

      {/* the path up to the fair, and the couples walking it */}
      <path d="M60 452 C140 440 210 424 270 408 S380 362 470 332" fill="none" stroke="#E9E1CC" strokeWidth="5" strokeLinecap="round" />
      {COUPLES.map((c, i) => (
        <g key={`cp${i}`}>
          <Walker x={c.x - 3 * c.s} y={c.y} s={c.s} body={c.a} skin={c.skinA} />
          <Walker x={c.x + 3 * c.s} y={c.y - 1} s={c.s} body={c.b} skin={c.skinB} />
        </g>
      ))}

      <rect x="0" y="404" width={S} height="70" fill="url(#sb-mist)" />

      {/* her courtyard */}
      <path d="M0 452 L600 462 L600 600 L0 600 Z" fill="#C2BBAD" />
      <path d="M0 500 L600 506 M0 552 L600 556 M90 452 L86 500 M220 501 L216 552 M380 503 L377 554 M520 505 L517 556 M140 552 L138 600 M300 554 L298 600 M460 556 L458 600" stroke="#ABA497" strokeWidth="2" fill="none" />
      <path d="M150 446 L600 440 L600 462 L150 458 Z" fill="#9C9588" />
      <path d="M190 446 L190 458 M240 445 L240 458 M290 444 L290 459 M340 444 L340 459 M400 443 L400 460 M460 442 L460 460 M520 441 L520 461 M570 441 L570 461" stroke="#87807A" strokeWidth="1.4" />

      {/* the house corner */}
      <rect x="0" y="300" width="120" height="158" fill="#9A948B" />
      <rect x="0" y="330" width="120" height="7" fill="#6B4A2E" />
      <rect x="0" y="384" width="120" height="7" fill="#6B4A2E" />
      <rect x="0" y="432" width="120" height="7" fill="#6B4A2E" />
      <rect x="40" y="372" width="50" height="86" fill="#33261F" stroke="#6B4A2E" strokeWidth="4" />
      <path d="M0 286 L150 312 L150 320 L0 296 Z" fill="#4A565C" />

      {/* a ghughuti on the wall */}
      <g transform="translate(362 440)">
        <path d="M8 -4 L20 -2 L9 1 Z" fill="#8C7D70" />
        <ellipse cx="0" cy="-4" rx="9.5" ry="6" fill="#A99A8C" />
        <circle cx="-8" cy="-10" r="4.2" fill="#9A8B7E" />
        <path d="M-12 -10 l-3 1 l3 1 Z" fill="#4A403A" />
        <circle cx="-9" cy="-11" r="0.9" fill="#1E1A18" />
        <circle cx="-5" cy="-7" r="0.8" fill="#F1ECE4" />
        <circle cx="-3.5" cy="-8.5" r="0.8" fill="#F1ECE4" />
        <circle cx="-4" cy="-5.5" r="0.8" fill="#F1ECE4" />
      </g>

      {/* the okhli, grain spilled around it */}
      <ellipse cx="265" cy="558" rx="25" ry="9" fill="#A39D91" />
      <ellipse cx="265" cy="557" rx="14" ry="4.5" fill="#3A332C" />
      {GRAIN.map((g, i) => <circle key={`g${i}`} cx={g.x.toFixed(1)} cy={g.y.toFixed(1)} r="1.3" fill="#D8B45C" />)}

      {/* the winnowing basket */}
      <path d="M332 586 Q328 566 344 560 L390 556 Q402 558 400 570 L396 590 Q362 596 332 586 Z" fill="#C9A66A" />
      <path d="M338 578 Q366 572 398 576 M336 568 Q366 562 398 564" fill="none" stroke="#B08F55" strokeWidth="1.4" />
      {BASKET_GRAIN.map((g, i) => <circle key={`bg${i}`} cx={g.x.toFixed(1)} cy={g.y.toFixed(1)} r="1.3" fill="#E1C06A" />)}

      {/* her, pounding grain */}
      <g transform="translate(205 562) scale(1.8)">
        <path d="M33.5 -168 L33.5 -26" stroke="#8A6A46" strokeWidth="6" strokeLinecap="round" />
        <path d="M33.5 -27 L33.5 -20" stroke="#5A5550" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M9 -98 Q22 -104 31 -105" fill="none" stroke="#A88D5C" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M-17 0 L-11 -66 L13 -66 L20 0 Q2 4 -17 0 Z" fill="#6E8094" />
        <path d="M-17 0 Q2 4 20 0 L19 -6 Q2 -2 -16 -6 Z" fill="#586A7C" />
        <rect x="0" y="-34" width="8" height="7" fill="#8496A8" transform="rotate(-8 4 -30)" />
        <path d="M0.5 -33.5 l7.5 -1 M1 -27.5 l7.5 -1" stroke="#5E7083" strokeWidth="0.6" strokeDasharray="1 1" />
        <path d="M-11 -66 L-9 -106 Q2 -112 13 -106 L13 -66 Z" fill="#B59A68" />
        <path d="M-9 -104 Q2 -110 8 -108 L-2 -66 L-11 -66 Z" fill="#6E8094" />
        <path d="M-12 -70 L14 -70 L14 -63 L-12 -63 Z" fill="#8C7B66" />
        <path d="M16 0 l8 1 l-1 2.4 l-8 0 Z" fill="#ECCBAE" />
        <rect x="-1" y="-116" width="8" height="9" fill="#ECCBAE" />
        <circle cx="3" cy="-123" r="10.5" fill="#ECCBAE" />
        <path d="M-7 -124 Q-6 -136 5 -135 Q14 -134 14 -126 Q8 -129 2 -126 L-1 -116 Q-7 -116 -9 -120 Z" fill="#2A2420" />
        <circle cx="-9" cy="-121" r="5.5" fill="#2A2420" />
        <path d="M12.5 -128 q4 4 2 10" fill="none" stroke="#2A2420" strokeWidth="1" />
        <circle cx="4" cy="-118.5" r="1.3" fill="#C9A24A" />
        <path d="M6 -102 Q20 -118 31 -127" fill="none" stroke="#B59A68" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="33" cy="-128" r="3.8" fill="#ECCBAE" />
        <circle cx="33" cy="-105" r="3.8" fill="#DDB596" />
      </g>

      <CoverTitle lines={['Saera', 'basgyal']} />
    </svg>
  );
}
