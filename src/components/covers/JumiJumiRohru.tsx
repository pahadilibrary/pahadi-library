import { peakDetail, polygon, ridge, seeded, trees, fillDown, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Jumi jumi Rohru ri jaatre.
 * The jatra at Rohru: a wooden temple hung with bunting, apple orchards on
 * the slope behind, and a line of nati dancers circling, hand in hand, to the
 * dhol and the narsingha. In front, she dances on with a white rumaal raised,
 * glancing at him with a look that says she isn't that easily caught. He has
 * stopped where he stands, his hand on his heart.
 */

const FAR: Pt[] = [[0, 236], [80, 224], [150, 232], [214, 206], [272, 216], [340, 188], [404, 210], [458, 194], [520, 214], [600, 200]];
const FAR_PEAKS = [3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.42));
const MIDFAR = ridge([[0, 262], [140, 252], [260, 262], [380, 250], [500, 256], [600, 246]], 12, 4, 401);
const MID = ridge([[0, 288], [90, 276], [190, 284], [300, 300], [420, 296], [520, 286], [600, 292]], 10, 3, 403);
const MEADOW = ridge([[0, 372], [300, 368], [600, 370]], 14, 2, 405);

const rng = seeded(409);

/* apple orchards in terraced rows on the slope below the ridge */
const ORCHARD_ROWS = [318, 336, 354];
const ORCHARD = ORCHARD_ROWS.flatMap((y, row) =>
  Array.from({ length: 17 }, (_, i) => ({ x: 98 + i * 20 + (row % 2) * 10 + (rng() - 0.5) * 4, y: y + (rng() - 0.5) * 3 })).filter(
    (t) => t.x < 428,
  ),
);

/* the bunting, from a pole on the left to the temple's eaves */
const B0: Pt = [16, 256];
const B1: Pt = [210, 332];
const B2: Pt = [438, 324];
const bez = (t: number): Pt => [
  (1 - t) ** 2 * B0[0] + 2 * t * (1 - t) * B1[0] + t ** 2 * B2[0],
  (1 - t) ** 2 * B0[1] + 2 * t * (1 - t) * B1[1] + t ** 2 * B2[1],
];
const FLAG_COLORS = ['#D99A3A', '#B8452F', '#3E7A54', '#F2EDE2', '#3D4A72', '#E1B84A', '#8A3A5C'];
const FLAGS = Array.from({ length: 24 }, (_, i) => {
  const t = 0.03 + i * 0.041;
  const [x, y] = bez(t);
  return { x, y, color: FLAG_COLORS[i % FLAG_COLORS.length] };
});

/* the nati line: men in caps and coats, women in kurtas and dhatu, hand in hand.
   Placed so that one dancer stands hidden right behind her, and the joined
   hands on either side fall behind her shoulders. */
interface DancerSpec {
  x: number;
  y: number;
  man: boolean;
  coat: string;
  top: string;
  skin: string;
}
const DS = 0.86;
const LINE: DancerSpec[] = [
  { x: 163, y: 454, man: true, coat: '#5B4636', top: '#8D8A86', skin: '#D6A47E' },
  { x: 194, y: 451, man: false, coat: '#C9973C', top: '#3E5C8A', skin: '#EDC9A8' },
  { x: 225, y: 449, man: true, coat: '#E4DCCB', top: '#6E6A66', skin: '#B98157' },
  { x: 256, y: 447, man: false, coat: '#3E7A54', top: '#C8443A', skin: '#9A6644' },
  { x: 287, y: 446, man: true, coat: '#4A4E57', top: '#A49E94', skin: '#E2B48F' },
  { x: 318, y: 446, man: false, coat: '#5B4636', top: '#3E5C8A', skin: '#D6A47E' },
  { x: 349, y: 446, man: true, coat: '#7A6A52', top: '#8D8A86', skin: '#C48D66' },
  { x: 380, y: 447, man: false, coat: '#3D4A72', top: '#D46A8A', skin: '#EDC9A8' },
  { x: 411, y: 449, man: true, coat: '#5B4636', top: '#6E6A66', skin: '#A87250' },
  { x: 442, y: 451, man: false, coat: '#2F6E6B', top: '#E1B84A', skin: '#C48D66' },
];
const shoulder = (d: DancerSpec, side: -1 | 1): Pt => [d.x + side * 5 * DS, d.y - 33 * DS];

function Dancer({ d }: { d: DancerSpec }) {
  return (
    <g transform={`translate(${d.x} ${d.y}) scale(${DS})`}>
      {d.man ? (
        <>
          <path d="M-3.6 0 L-3 -15 L-0.3 -15 L-0.8 0 Z M0.8 0 L0.3 -15 L3 -15 L3.6 0 Z" fill="#EDE7DA" />
          <ellipse cx="-2.4" cy="0" rx="2.4" ry="1" fill="#2B2420" />
          <ellipse cx="2.4" cy="0" rx="2.4" ry="1" fill="#2B2420" />
          <path d="M-7 -13 L-5.2 -34 Q0 -36.4 5.2 -34 L7 -13 Q0 -11.6 -7 -13 Z" fill={d.coat} />
          <rect x="-1.3" y="-38.5" width="2.6" height="4" fill={d.skin} />
          <circle cx="0" cy="-41.5" r="4.3" fill={d.skin} />
          <path d="M-4.4 -43 L-4.2 -48 Q0 -49.2 4.2 -48 L4.4 -43 Z" fill={d.top} />
          <path d="M-4.5 -42.4 L4.5 -42.4 L4.4 -44.8 L-4.4 -44.8 Z" fill="#7A2D3B" />
        </>
      ) : (
        <>
          <path d="M-3.4 0 L-3 -8 L-0.4 -8 L-0.8 0 Z M0.8 0 L0.4 -8 L3 -8 L3.4 0 Z" fill="#EDE5D3" />
          <ellipse cx="-2.2" cy="0" rx="2.2" ry="0.9" fill="#2B2420" />
          <ellipse cx="2.2" cy="0" rx="2.2" ry="0.9" fill="#2B2420" />
          <path d="M-8 -7 L-5 -34 Q0 -36.4 5 -34 L8 -7 Q0 -5.6 -8 -7 Z" fill={d.coat} />
          <path d="M-8 -7 Q0 -5.6 8 -7 L7.8 -9.4 Q0 -8 -7.8 -9.4 Z" fill="#EFE3C2" opacity="0.75" />
          <rect x="-1.2" y="-38" width="2.4" height="4" fill={d.skin} />
          <circle cx="0" cy="-41" r="4.1" fill={d.skin} />
          <path
            d="M-4.9 -41 Q-5 -47 0 -47.2 Q5 -47 4.9 -41 Q4.4 -38.6 5.8 -35.6 L3.4 -36 Q2.6 -40 2.4 -43 Q0 -44 -2.4 -43 Q-2.6 -40 -3.4 -36 L-5.8 -35.6 Q-4.4 -38.6 -4.9 -41 Z"
            fill={d.top}
          />
        </>
      )}
    </g>
  );
}

/* scattered marigold petals on the dancing ground */
const PETALS = Array.from({ length: 34 }, () => ({
  x: 6 + rng() * 588,
  y: 486 + rng() * 108,
  r: 1.6 + rng() * 1.6,
  c: rng() > 0.45 ? '#E8962E' : '#F2B83A',
}));
const TUFTS = Array.from({ length: 16 }, () => {
  const x = 6 + rng() * 588;
  return { x, y: 380 + rng() * 84 };
}).filter((t) => t.y > yAt(MEADOW, t.x) + 6);

/* the narrow strip of temple fringe (jhallar) under each roof */
const fringe = (from: number, to: number, y: number, len: number) =>
  Array.from({ length: Math.floor((to - from) / 6) + 1 }, (_, i) => from + i * 6).map((x) => `M${x} ${y} L${x} ${y + len}`).join(' ');

/* him: fair, a cream kurta and churidar, charcoal sadri, grey cap with a maroon velvet band */
const HIS_SKIN = '#E8C4A2';
/* her: wheatish, a deep teal kurta with a saffron border, gold gachi, plum dhatu */
const HER_SKIN = '#C38C63';

export default function JumiJumiRohruCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Jumi jumi Rohru ri jaatre: at the fair in Rohru a young woman dances the nati with a white handkerchief raised, glancing back at a young man in a Himachali cap who stands with his hand on his heart; behind them a line of dancers circles hand in hand before a wooden temple hung with bunting"
    >
      <defs>
        <linearGradient id="rj-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CADBE6" />
          <stop offset="0.55" stopColor="#ECEADF" />
          <stop offset="1" stopColor="#F4E6C8" />
        </linearGradient>
        <radialGradient id="rj-glow">
          <stop offset="0" stopColor="#FFF4DA" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF4DA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rj-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF0EA" stopOpacity="0" />
          <stop offset="0.5" stopColor="#EEF0EA" stopOpacity="0.72" />
          <stop offset="1" stopColor="#EEF0EA" stopOpacity="0" />
        </linearGradient>
        <clipPath id="rj-kilta">
          <path d="M489 478 L571 478 L548 592 L512 592 Z" />
        </clipPath>
      </defs>

      <rect width={S} height={S} fill="url(#rj-sky)" />
      <circle cx="536" cy="84" r="84" fill="url(#rj-glow)" />
      <circle cx="536" cy="84" r="18" fill="#FFF4DA" />

      {/* the snows above the Pabbar valley */}
      <path d={fillDown(FAR, S)} fill="#B6C3CF" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#9AAAB8" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FFFFFF" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#DCE4EB" />)}
      <rect x="0" y="212" width={S} height="80" fill="url(#rj-mist)" />
      <path d={fillDown(MIDFAR, S)} fill="#A9B5AE" />
      <path d={trees(MIDFAR, 0, S, 14, 4, 8, 407)} fill="#93A199" />
      <rect x="0" y="240" width={S} height="56" fill="url(#rj-mist)" />

      {/* the near slope: deodar along the ridge, orchards in terraces below */}
      <path d={fillDown(MID, S)} fill="#93A66A" />
      <path d={trees(MID, 0, S, 11, 9, 17, 411)} fill="#4E6243" />
      {ORCHARD_ROWS.map((y, i) => (
        <path key={`ter${i}`} d={`M88 ${y + 1.5} Q260 ${y - 1} 432 ${y + 1}`} fill="none" stroke="#7E9256" strokeWidth="1.6" />
      ))}
      {ORCHARD.map((t, i) => (
        <g key={`ap${i}`}>
          <path d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -5`} stroke="#6B5440" strokeWidth="1.4" />
          <circle cx={t.x.toFixed(1)} cy={(t.y - 9).toFixed(1)} r="6.2" fill="#6E8B4B" />
          <circle cx={(t.x - 1.6).toFixed(1)} cy={(t.y - 10.6).toFixed(1)} r="3" fill="#82A05B" />
          <circle cx={(t.x + 2.6).toFixed(1)} cy={(t.y - 7.4).toFixed(1)} r="1.15" fill="#C8443A" />
          <circle cx={(t.x - 2.8).toFixed(1)} cy={(t.y - 6.6).toFixed(1)} r="1.15" fill="#C8443A" />
          <circle cx={(t.x + 0.6).toFixed(1)} cy={(t.y - 12.6).toFixed(1)} r="1.05" fill="#D4543F" />
        </g>
      ))}

      {/* two old deodars at the edge of the ground */}
      {[[40, 376, 104], [76, 374, 76]].map(([x, y, h], i) => (
        <g key={`dd${i}`}>
          <rect x={x - 2.4} y={y - 14} width="4.8" height="16" fill="#5A4636" />
          {[0, 1, 2, 3].map((k) => {
            const top = y - h + k * h * 0.2;
            const base = y - 10 - (3 - k) * h * 0.12;
            const w = h * (0.14 + k * 0.07);
            return <path key={k} d={`M${x} ${top} L${x + w} ${base} Q${x} ${base - 4} ${x - w} ${base} Z`} fill={k % 2 ? '#3F5238' : '#465B3E'} />;
          })}
        </g>
      ))}

      {/* the meadow where the jatra gathers */}
      <path d={fillDown(MEADOW, S)} fill="#A9B972" />
      {TUFTS.map((t, i) => (
        <path key={`t${i}`} d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l-3 -7 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -8 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l3 -7`} stroke="#8C9C5A" strokeWidth="1.4" strokeLinecap="round" />
      ))}

      {/* the temple: stone and timber below, tiered slate roofs above */}
      <g>
        <rect x="440" y="362" width="132" height="12" fill="#A39A8B" />
        <rect x="440" y="362" width="132" height="2.4" fill="#BFB6A6" />
        <rect x="494" y="370" width="24" height="4" fill="#B3AA9A" />
        <rect x="458" y="322" width="96" height="40" fill="#D6CDBB" />
        {[327, 337, 347, 357].map((y) => <rect key={y} x="458" y={y} width="96" height="3" fill="#6F5038" />)}
        <rect x="494" y="331" width="24" height="31" fill="#9C7A52" />
        <rect x="497.5" y="334.5" width="17" height="27.5" fill="#3E2C22" />
        <rect x="467" y="337" width="9" height="11" fill="#3E2C22" />
        <rect x="536" y="337" width="9" height="11" fill="#3E2C22" />
        <path d={polygon([[430, 325], [582, 325], [552, 300], [460, 300]])} fill="#5B6870" />
        <path d="M436 320 L576 320 M443 314 L569 314 M449 308 L563 308" stroke="#6E7C84" strokeWidth="1.2" />
        <rect x="430" y="323.5" width="152" height="3" fill="#47525A" />
        <path d={fringe(434, 578, 327, 6)} stroke="#8A6A4A" strokeWidth="1.6" />
        <rect x="474" y="280" width="64" height="20" fill="#8A6A4A" />
        <rect x="470" y="292" width="72" height="8" fill="#6F5038" />
        <path d="M478 292 L478 300 M488 292 L488 300 M498 292 L498 300 M508 292 L508 300 M518 292 L518 300 M528 292 L528 300 M538 292 L538 300" stroke="#9C7A52" strokeWidth="1.4" />
        <path d={polygon([[454, 284], [558, 284], [534, 262], [478, 262]])} fill="#5B6870" />
        <path d="M461 278 L551 278 M468 271 L544 271" stroke="#6E7C84" strokeWidth="1.2" />
        <rect x="454" y="282.6" width="104" height="2.6" fill="#47525A" />
        <path d={fringe(458, 554, 285, 5)} stroke="#8A6A4A" strokeWidth="1.4" />
        <rect x="488" y="250" width="36" height="12" fill="#8A6A4A" />
        <path d={polygon([[470, 254], [542, 254], [506, 225]])} fill="#56636B" />
        <rect x="470" y="252.6" width="72" height="2.4" fill="#47525A" />
        <path d="M506 225 L506 210" stroke="#C9A24A" strokeWidth="1.6" />
        <circle cx="506" cy="220" r="3.2" fill="#C9A24A" />
        <circle cx="506" cy="213.6" r="2.3" fill="#D9B45A" />
      </g>

      {/* the devta's flag on its pole */}
      <path d="M588 374 L588 222" stroke="#6F5038" strokeWidth="2.4" />
      <path d="M588 224 Q572 228 560 236 Q574 240 588 248 Z" fill="#D99A3A" />
      <path d="M588 230 Q578 233 571 236 Q579 239 588 242 Z" fill="#B8452F" />

      {/* the bunting */}
      <path d="M16 420 L16 252" stroke="#6F5038" strokeWidth="2.6" />
      <path d={`M${B0[0]} ${B0[1]} Q${B1[0]} ${B1[1]} ${B2[0]} ${B2[1]}`} fill="none" stroke="#6B5A48" strokeWidth="1" />
      {FLAGS.map((f, i) => (
        <path key={`fl${i}`} d={`M${(f.x - 5).toFixed(1)} ${f.y.toFixed(1)} L${(f.x + 5).toFixed(1)} ${f.y.toFixed(1)} L${f.x.toFixed(1)} ${(f.y + 13).toFixed(1)} Z`} fill={f.color} />
      ))}

      {/* the nati line, circling hand in hand */}
      {LINE.slice(0, -1).map((a, i) => {
        const b = LINE[i + 1];
        const [ax, ay] = shoulder(a, 1);
        const [bx, by] = shoulder(b, -1);
        const mx = (ax + bx) / 2;
        const my = (ay + by) / 2 + 8 * DS;
        return (
          <g key={`arm${i}`}>
            <path d={`M${ax.toFixed(1)} ${ay.toFixed(1)} L${mx.toFixed(1)} ${my.toFixed(1)}`} stroke={a.coat} strokeWidth={2.6 * DS} strokeLinecap="round" />
            <path d={`M${bx.toFixed(1)} ${by.toFixed(1)} L${mx.toFixed(1)} ${my.toFixed(1)}`} stroke={b.coat} strokeWidth={2.6 * DS} strokeLinecap="round" />
            <circle cx={mx.toFixed(1)} cy={my.toFixed(1)} r={1.5 * DS} fill={a.skin} />
          </g>
        );
      })}
      {LINE.map((d, i) => <Dancer key={`dn${i}`} d={d} />)}

      {/* the band, before the temple steps: a dhol and a narsingha */}
      <g transform={`translate(476 410) scale(0.76)`}>
        <path d="M-3.6 0 L-3 -15 L-0.3 -15 L-0.8 0 Z M0.8 0 L0.3 -15 L3 -15 L3.6 0 Z" fill="#EDE7DA" />
        <path d="M-7 -13 L-5.2 -34 Q0 -36.4 5.2 -34 L7 -13 Q0 -11.6 -7 -13 Z" fill="#E4DCCB" />
        <circle cx="0" cy="-41.5" r="4.3" fill="#B98157" />
        <path d="M-4.4 -43 L-4.2 -48 Q0 -49.2 4.2 -48 L4.4 -43 Z" fill="#8D8A86" />
        <path d="M-4.5 -42.4 L4.5 -42.4 L4.4 -44.8 L-4.4 -44.8 Z" fill="#7A2D3B" />
        <path d="M-10 -28 L10 -28 L10 -17 L-10 -17 Z" fill="#9C5A34" />
        <ellipse cx="-10" cy="-22.5" rx="2.4" ry="5.6" fill="#E9DFC9" />
        <ellipse cx="10" cy="-22.5" rx="2.4" ry="5.6" fill="#DCD1B8" />
        <path d="M-8 -27 L-4 -18 L0 -27 L4 -18 L8 -27" fill="none" stroke="#E9DFC9" strokeWidth="0.8" />
        <path d="M-5 -32 L-13 -25 M5 -32 L13 -26 L15 -31" fill="none" stroke="#E4DCCB" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g transform={`translate(552 408) scale(0.76)`}>
        <path d="M-3.6 0 L-3 -15 L-0.3 -15 L-0.8 0 Z M0.8 0 L0.3 -15 L3 -15 L3.6 0 Z" fill="#EDE7DA" />
        <path d="M-7 -13 L-5.2 -34 Q0 -36.4 5.2 -34 L7 -13 Q0 -11.6 -7 -13 Z" fill="#5B4636" />
        <circle cx="0" cy="-41.5" r="4.3" fill="#D6A47E" />
        <path d="M-4.4 -43 L-4.2 -48 Q0 -49.2 4.2 -48 L4.4 -43 Z" fill="#6E6A66" />
        <path d="M-4.5 -42.4 L4.5 -42.4 L4.4 -44.8 L-4.4 -44.8 Z" fill="#7A2D3B" />
        <path d="M-5 -32 L-6 -38 L-2 -40 M5 -32 L6 -38 L3 -40" fill="none" stroke="#5B4636" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {/* the narsingha: an S of brass, its bell lifted to the sky */}
        <path d="M-2 -40 C-12 -44 -14 -54 -6 -58 C2 -62 2 -72 -6 -76" fill="none" stroke="#C9A24A" strokeWidth="2" strokeLinecap="round" />
        <path d="M-6.6 -75 L-14 -84 L-2.4 -82 Z" fill="#D9B45A" />
      </g>

      {/* the trodden ground in front */}
      <path d={polygon([[0, 480], [300, 472], [600, 476], [600, 600], [0, 600]])} fill="#D8C9A3" />
      <path d="M0 480 L300 472 L600 476" fill="none" stroke="#BFAE84" strokeWidth="2.2" />
      {PETALS.map((p, i) => <circle key={`p${i}`} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} fill={p.c} />)}

      {/* a kilta of apples from the orchards, set down by the dancing ground */}
      <g>
        <ellipse cx="530" cy="593" rx="34" ry="5" fill="#000" opacity="0.14" />
        <path d="M489 478 L571 478 L548 592 L512 592 Z" fill="#B48A52" />
        <g clipPath="url(#rj-kilta)" stroke="#97723F" strokeWidth="1.3" opacity="0.8">
          {Array.from({ length: 16 }, (_, i) => 470 + i * 8).map((x) => (
            <path key={`kw${x}`} d={`M${x} 478 L${x + 30} 592 M${x + 30} 478 L${x} 592`} />
          ))}
        </g>
        <path d="M494 502 L566 502 M499 526 L561 526 M504 550 L556 550 M509 574 L551 574" stroke="#8E6A3C" strokeWidth="2.2" />
        {[
          [503, 470, 9, '#C8443A'], [521, 466, 9.5, '#B83A33'], [539, 468, 9, '#D04C3C'], [556, 472, 8.4, '#C03F35'],
          [512, 456, 8.6, '#D4543F'], [530, 453, 9, '#C8443A'], [547, 458, 8.4, '#B83A33'],
        ].map(([x, y, r, c], i) => (
          <g key={`apl${i}`}>
            <circle cx={x} cy={y} r={r} fill={c as string} />
            <circle cx={(x as number) - 3} cy={(y as number) - 3} r="2.2" fill="#F4D9C2" opacity="0.55" />
            <path d={`M${x} ${(y as number) - (r as number) + 1} l1 -3.4`} stroke="#5A4636" strokeWidth="1.1" strokeLinecap="round" />
          </g>
        ))}
        <path d="M533 444 q6 -4 10 0 q-6 3 -10 0 Z" fill="#5E7F43" />
        <rect x="485" y="474" width="90" height="8" rx="3" fill="#8E6A3C" />
        {/* and a marigold garland over the rim */}
        {Array.from({ length: 13 }, (_, i) => {
          const t = i / 12;
          const x = 488 + t * 84;
          const y = 480 + Math.sin(t * Math.PI) * 15;
          return <circle key={`mg${i}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r="3.6" fill={i % 2 ? '#F2B83A' : '#E8962E'} />;
        })}
      </g>

      {/* him: stopped where he stands, his hand on his heart */}
      <g transform="translate(126 590) scale(1.62)">
        <ellipse cx="2" cy="1" rx="19" ry="3.4" fill="#000" opacity="0.12" />
        <path d="M-9 0 L-7 -50 L0 -50 L-2 0 Z" fill="#E3DCCD" />
        <path d="M3 0 L2 -50 L10 -50 L12 0 Z" fill="#EFEAE0" />
        <path d="M-8.4 -8 l6 0.6 M-8.2 -4 l6 0.6 M3 -8 l7.6 0.4 M3.2 -4 l7.8 0.4" stroke="#CFC6B4" strokeWidth="0.9" />
        <ellipse cx="-3" cy="0.5" rx="7" ry="2.6" fill="#2B2420" />
        <ellipse cx="10" cy="0.5" rx="7" ry="2.6" fill="#2B2420" />
        <path d="M-9 -104 Q-17 -88 -19.5 -70" fill="none" stroke="#DDD6C6" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="-20" cy="-67" r="3.6" fill={HIS_SKIN} />
        <path d="M-16 -44 L-12 -108 Q0 -114 13 -108 L18 -44 Q1 -40 -16 -44 Z" fill="#F2EEE4" />
        <path d="M12.6 -60 L14.6 -44" stroke="#DCD5C5" strokeWidth="1.2" />
        <path d="M-12.4 -106.5 Q-8 -109.6 -3.5 -110 L2 -97 L7.5 -110.5 Q11 -109.6 13 -107.4 L14.6 -64 Q1 -61 -13.6 -64 Z" fill="#454B57" />
        {[[2.6, -92], [2.9, -84], [3.2, -76], [3.4, -68]].map(([x, y], i) => <circle key={`b${i}`} cx={x} cy={y} r="1" fill="#C9A24A" />)}
        <path d="M6.5 -79 L12.4 -79" stroke="#353A44" strokeWidth="1.2" />
        <path d="M-3.5 -110 Q1 -112 7.5 -110.5 L6.8 -107.8 Q1 -109.4 -3 -107.4 Z" fill="#F2EEE4" />
        <rect x="-3" y="-122" width="7" height="12" fill={HIS_SKIN} />
        <circle cx="1" cy="-129" r="10.5" fill={HIS_SKIN} />
        <path d="M10.6 -131 q3 2.4 0.3 4.4 Z" fill={HIS_SKIN} />
        <path d="M-10 -127 Q-11 -138 -2 -139.6 L-1 -134 Q-7 -132 -6.6 -126 Z" fill="#2A2220" />
        <path d="M-9.5 -131 Q-11 -124 -7 -119 L-4 -121 Q-7 -126 -6 -131 Z" fill="#2A2220" />
        <circle cx="-4.5" cy="-127.5" r="2.1" fill="#D4A684" />
        <circle cx="6.4" cy="-129.6" r="1.1" fill="#231D1A" />
        <path d="M4.2 -132.8 q2.2 -1.3 4.8 -0.2" fill="none" stroke="#2A2220" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M6 -124.9 q2.4 1 4.8 -0.3" fill="none" stroke="#2A2220" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M7 -121.8 q1.8 1 3.6 0" fill="none" stroke="#A4614A" strokeWidth="0.9" strokeLinecap="round" />
        <circle cx="4.8" cy="-125.5" r="2.6" fill="#E08E78" opacity="0.4" />
        {/* the Himachali cap: grey felt, maroon velvet band */}
        <path d="M-10.5 -134 L-10 -149 Q1 -152 12 -149 L12.5 -134 Z" fill="#8E8A84" />
        <path d="M-10 -149 Q1 -152.6 12 -149 Q1 -146.4 -10 -149 Z" fill="#7C7872" />
        <path d="M-11 -133 L-10.7 -141 Q1 -143.5 12.3 -141 L12.6 -133 Q1 -131 -11 -133 Z" fill="#7A2D3B" />
        <path d="M-10.7 -141 Q1 -143.5 12.3 -141" fill="none" stroke="#C9A24A" strokeWidth="1" />
        {[[-6, -137], [-1, -137.4], [4, -137.4], [9, -137]].map(([x, y], i) => <circle key={`cd${i}`} cx={x} cy={y} r="0.8" fill="#D9B45A" />)}
        {/* his hand at his heart */}
        <path d="M8 -104 L17 -86 L5.5 -90.5" fill="none" stroke="#D2CABA" strokeWidth="7.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 -104 L17 -86 L5.5 -90.5" fill="none" stroke="#F2EEE4" strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="3.6" cy="-91.4" r="3.6" fill={HIS_SKIN} />
      </g>

      {/* her: dancing on, the rumaal raised, a glance back at him */}
      <g transform="translate(318 590) scale(1.62)">
        <ellipse cx="-2" cy="1" rx="21" ry="3.4" fill="#000" opacity="0.12" />
        <path d="M-9 -32 L-15 -2 L-9.5 -2 L-3 -32 Z" fill="#EDE5D3" />
        <path d="M3 -32 L6 -2 L11.5 -2 L9.5 -32 Z" fill="#E2D8C3" />
        <path d="M-13.4 -16 l5 1 M-12.4 -10 l5 1 M4.8 -14 l5.4 0 M5.4 -8 l5.6 0" stroke="#CFC3A8" strokeWidth="0.9" />
        <ellipse cx="-14" cy="-0.6" rx="5.6" ry="2.2" fill="#2B2420" />
        <ellipse cx="9.5" cy="-0.6" rx="5.6" ry="2.2" fill="#2B2420" />
        <path d="M8 -100 Q22 -92 30 -79" fill="none" stroke="#2A6260" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M27.4 -83.6 L29.8 -79.6" stroke="#D9963A" strokeWidth="6.6" />
        <circle cx="31" cy="-77" r="3.4" fill={HER_SKIN} />
        {/* the kurta, flaring as she turns */}
        <path d="M-12 -104 Q0 -110 12 -104 L15 -70 Q24 -46 24 -30 Q2 -22 -22 -32 Q-18 -50 -13 -70 Z" fill="#2F6E6B" />
        <path d="M-4 -66 Q-8 -50 -13 -34 M5 -66 Q9 -48 12 -28" fill="none" stroke="#28605D" strokeWidth="1.3" />
        <path d="M-22 -32 Q2 -22 24 -30 L23.4 -36.4 Q2 -28.6 -21 -38.4 Z" fill="#D9963A" />
        <path d="M-19 -35.4 l2.4 -2 l2.4 2 l2.4 -2 l2.4 2 l2.4 -2 l2.4 2 l2.4 -2 l2.4 2 l2.4 -2 l2.4 2 l2.4 -2 l2.4 2 l2.4 -2 l2.4 2 l2.4 -2 l2.4 2" fill="none" stroke="#F4E6C8" strokeWidth="0.9" strokeLinejoin="round" />
        {/* the gachi, a woven sash at her waist */}
        <path d="M-13 -72 L15 -72 L15.4 -66 L-13.4 -66 Z" fill="#E1B04A" />
        <path d="M-13.2 -69 L15.2 -69" stroke="#A4523A" strokeWidth="1.2" />
        <path d="M11 -67 L17 -50 L12 -51 Z" fill="#C9973C" />
        <path d="M-5 -106 L1 -98 L7 -106 Z" fill={HER_SKIN} />
        <path d="M-7 -103.4 Q0 -94 8 -103.4" fill="none" stroke="#C8CCD2" strokeWidth="1.4" />
        <circle cx="0.6" cy="-97.4" r="2.1" fill="#C8CCD2" />
        <circle cx="0.6" cy="-97.4" r="0.9" fill="#B8452F" />
        <rect x="-2.5" y="-117" width="8" height="11" fill={HER_SKIN} />
        <circle cx="1.5" cy="-123" r="10.5" fill={HER_SKIN} />
        <path d="M-8.6 -126 q-3 2.4 -0.4 4.6 Z" fill={HER_SKIN} />
        <path d="M-9.6 -129 Q-1.5 -132.6 7 -130 L6.9 -129 Q-1.5 -131.4 -9.3 -128 Z" fill="#2A2220" />
        {/* the dhatu, plum with white sprigs, knotted at the nape, its ends flying as she turns */}
        <path d="M13 -117 Q22 -116 27 -108 L23 -106 Q19 -111 13.4 -114 Z" fill="#7A3050" />
        <path d="M13.4 -116 Q20 -110 21 -100 L17.4 -100 Q17 -108 12.8 -113 Z" fill="#6E2A48" />
        <path d="M-9.8 -129.2 Q-9 -137.6 2 -138 Q13.5 -137.2 13.4 -124 L12.8 -116.5 Q8.6 -120 7.2 -129.8 Q-1 -133.2 -9.8 -129.2 Z" fill="#8A3A5C" />
        {[[0, -135], [6, -134.6], [10.4, -129], [-5, -133.2], [4, -131.6], [9.8, -122.4]].map(([x, y], i) => (
          <circle key={`dt${i}`} cx={x} cy={y} r="0.9" fill="#F4E6E0" />
        ))}
        <circle cx="13.4" cy="-117.5" r="2.6" fill="#7A3050" />
        <circle cx="-4.2" cy="-123.4" r="1.05" fill="#231D1A" />
        <path d="M-6.9 -126.4 q2 -1.4 4.6 -0.5" fill="none" stroke="#3A2A24" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M-7.8 -118.9 q2.6 1.7 5 -0.7" fill="none" stroke="#7E3E34" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="-3.4" cy="-120" r="2.5" fill="#D98670" opacity="0.45" />
        <circle cx="6.8" cy="-117.2" r="1.6" fill="none" stroke="#C8CCD2" strokeWidth="0.9" />
        {/* her arm raised, the white rumaal in her hand */}
        <path d="M-7 -101 Q-20 -112 -25 -139" fill="none" stroke="#2F6E6B" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M-24 -134.6 L-24.9 -139.4" stroke="#D9963A" strokeWidth="6.6" />
        <circle cx="-25.6" cy="-143" r="3.4" fill={HER_SKIN} />
        <path d="M-25 -145.6 Q-32 -153 -41 -149 Q-39 -141 -45 -133 Q-36 -134 -29 -139 Z" fill="#F7F3EA" />
        <path d="M-41 -149 Q-39 -141 -45 -133" fill="none" stroke="#D46A5A" strokeWidth="0.8" />
      </g>

      <CoverTitle lines={['Jumi jumi', 'Rohru ri jaatre']} overline="MAHASUVI" />
    </svg>
  );
}
