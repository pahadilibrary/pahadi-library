import { fillDown, ridge, seeded, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle, TinyHouse } from './shared';

/**
 * Cover — Manaiki peerh.
 * An overcast day in a Kumaoni village. The stone path climbs from the
 * village up the oak ridge, and the wind off the oaks blows along it. A young
 * man with a suitcase is near the top, about to go over into the light. At
 * the bottom of the path an old woman shades her eyes to watch him go, and an
 * old man sits on the stone wall with his stick. A ghughuti flies along the
 * path. Across the valley are the terraced fields where children play gin,
 * and the old houses, some of them fallen in. A hisalu bush hangs with golden
 * berries in front.
 */

const FAR = ridge([[0, 262], [60, 246], [130, 258], [200, 238], [270, 254], [340, 236], [410, 252], [480, 240], [540, 254], [600, 244]], 12, 3, 501);
const FAR2 = ridge([[0, 292], [100, 280], [200, 296], [300, 284], [400, 300], [500, 288], [600, 298]], 12, 3, 503);

/* the terraced slope across the valley */
const HILL = ridge([[0, 318], [70, 308], [150, 318], [230, 334], [310, 352], [380, 374], [450, 398]], 12, 2, 505);
const TERRACE_FILLS = ['#A9AD82', '#B4AF80', '#9EA57C', '#ACA67A'];
const TERRACES = Array.from({ length: 9 }, (_, k) => HILL.map(([x, y]) => [x, y + k * 15] as Pt));
const onTerrace = (x: number, k: number) => yAt(HILL, x) + k * 15;

/* the oak ridge, rising to the right; the path goes over its top */
const OAK = ridge([[100, 508], [170, 480], [230, 452], [290, 418], [340, 382], [390, 342], [440, 302], [490, 270], [540, 246], [580, 232], [600, 226]], 10, 3, 507);
const FORE = ridge([[0, 505], [100, 500], [200, 508], [300, 518], [400, 530], [500, 540], [600, 548]], 12, 2, 509);

/* the stone path: a curve from the village up to the crest, narrowing as it climbs */
const P0: Pt = [300, 604];
const P1: Pt = [430, 536];
const P2: Pt = [318, 408];
const P3: Pt = [462, 288];
function bez(t: number): Pt {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return [a * P0[0] + b * P1[0] + c * P2[0] + d * P3[0], a * P0[1] + b * P1[1] + c * P2[1] + d * P3[1]];
}
function bezDir(t: number): Pt {
  const u = 1 - t;
  const dx = 3 * u * u * (P1[0] - P0[0]) + 6 * u * t * (P2[0] - P1[0]) + 3 * t * t * (P3[0] - P2[0]);
  const dy = 3 * u * u * (P1[1] - P0[1]) + 6 * u * t * (P2[1] - P1[1]) + 3 * t * t * (P3[1] - P2[1]);
  const l = Math.hypot(dx, dy) || 1;
  return [dx / l, dy / l];
}
const pathW = (t: number) => 4 + 72 * Math.pow(1 - t, 1.5);

const SAMPLES = Array.from({ length: 401 }, (_, i) => {
  const t = i / 400;
  const [x, y] = bez(t);
  const [dx, dy] = bezDir(t);
  return { t, x, y, dx, dy, w: pathW(t) };
});
const LEFT = SAMPLES.filter((_, i) => i % 5 === 0).map((s) => [s.x - (s.dy * s.w) / 2, s.y + (s.dx * s.w) / 2] as Pt);
const RIGHT = SAMPLES.filter((_, i) => i % 5 === 0).map((s) => [s.x + (s.dy * s.w) / 2, s.y - (s.dx * s.w) / 2] as Pt);
const line = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
const PATH_D = `${line(LEFT)} ${line([...RIGHT].reverse()).replace(/^M/, 'L')} Z`;

const rng = seeded(511);

/* the stones of the path, row by row */
const STONES: { x: number; y: number; rx: number; ry: number; a: number }[] = [];
{
  let walked = 0;
  let next = 0;
  for (let i = 1; i < SAMPLES.length; i++) {
    const s = SAMPLES[i];
    walked += Math.hypot(s.x - SAMPLES[i - 1].x, s.y - SAMPLES[i - 1].y);
    if (walked < next || s.w < 8) continue;
    const n = Math.max(1, Math.round(s.w / 13));
    for (let j = 0; j < n; j++) {
      const off = -s.w / 2 + ((j + 0.5) * s.w) / n + (rng() - 0.5) * 2;
      const rx = ((s.w / n) * 0.4) * (0.85 + rng() * 0.3);
      STONES.push({ x: s.x - s.dy * off, y: s.y + s.dx * off, rx, ry: Math.max(0.8, rx * 0.5), a: (Math.atan2(s.dy, s.dx) * 180) / Math.PI + 90 });
    }
    next = walked + Math.max(2.6, s.w * 0.19 + 1.6);
  }
}

/* banj oaks: round, dense crowns, the wind showing the silver undersides of the leaves */
type Oak = { x: number; y: number; r: number; lobes: { x: number; y: number; r: number; c: string }[]; flecks: { x: number; y: number; rx: number }[] };
function makeOak(x: number, y: number, r: number, tones: string[]): Oak {
  const lobes = Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI + (i / 5) * Math.PI + (rng() - 0.5) * 0.3;
    return { x: x + Math.cos(a) * r * 0.62, y: y + Math.sin(a) * r * 0.56, r: r * (0.46 + rng() * 0.16), c: tones[i % tones.length] };
  });
  const flecks = Array.from({ length: 5 }, () => ({ x: x - r * 0.62 + rng() * r * 0.9, y: y - r * 0.72 + rng() * r * 0.8, rx: 2.2 + rng() * 1.8 }));
  return { x, y, r, lobes, flecks };
}
const BACK_TONES = ['#5C6C54', '#56664F', '#62725A'];
const FRONT_TONES = ['#52634A', '#4B5B44', '#5A6B50'];

const BACK_OAKS: Oak[] = [];
for (let x = 196; x < 620; x += 22 + rng() * 8) {
  const r = 17 + rng() * 8;
  BACK_OAKS.push(makeOak(x, yAt(OAK, Math.min(x, 600)) - r * 0.45, r, BACK_TONES));
}

/* the oaks down the face of the ridge, kept off the path and the walker */
const WALKER = bez(0.9);
const FRONT_OAKS: Oak[] = [];
for (let x = 170; x < 620; x += 30) {
  for (let j = 0; j < 6; j++) {
    const ox = x + (rng() - 0.5) * 16;
    const oy = yAt(OAK, Math.min(ox, 600)) + 30 + j * 32 + (rng() - 0.5) * 12;
    const r = 16 + rng() * 7;
    if (oy > 556) continue;
    const near = SAMPLES.some((s) => Math.hypot(s.x - ox, s.y - oy) < r + s.w / 2 + 6);
    const onWalker = Math.abs(ox - WALKER[0]) < 30 && oy > WALKER[1] - 40 && oy < WALKER[1] + 24;
    if (!near && !onWalker) FRONT_OAKS.push(makeOak(ox, oy, r, FRONT_TONES));
  }
}

function OakTree({ oak, base, light }: { oak: Oak; base: string; light: string }) {
  const { x, y, r } = oak;
  return (
    <g>
      <path d={`M${(x - r * 0.1).toFixed(1)} ${(y + r * 0.5).toFixed(1)} L${(x - r * 0.08).toFixed(1)} ${(y + r * 1.35).toFixed(1)} L${(x + r * 0.12).toFixed(1)} ${(y + r * 1.35).toFixed(1)} L${(x + r * 0.1).toFixed(1)} ${(y + r * 0.5).toFixed(1)} Z`} fill="#40372F" />
      <ellipse cx={x.toFixed(1)} cy={(y + r * 0.1).toFixed(1)} rx={(r * 1.02).toFixed(1)} ry={(r * 0.86).toFixed(1)} fill={base} />
      {oak.lobes.map((l, i) => (
        <circle key={i} cx={l.x.toFixed(1)} cy={l.y.toFixed(1)} r={l.r.toFixed(1)} fill={l.c} />
      ))}
      <ellipse cx={x.toFixed(1)} cy={(y + r * 0.62).toFixed(1)} rx={(r * 0.8).toFixed(1)} ry={(r * 0.22).toFixed(1)} fill="#3C4838" opacity="0.6" />
      {oak.flecks.map((f, i) => (
        <ellipse key={`f${i}`} cx={f.x.toFixed(1)} cy={f.y.toFixed(1)} rx={f.rx.toFixed(1)} ry="1.1" transform={`rotate(-26 ${f.x.toFixed(1)} ${f.y.toFixed(1)})`} fill={light} opacity="0.85" />
      ))}
    </g>
  );
}

/* houses across the valley: one still lived in, two fallen in */
function RuinedHouse({ x, y, s, flip }: { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-7 9 L-7 1 L-4.4 0 L-2.6 2.2 L0.6 0.6 L3 2 L7 1.4 L7 9 Z" fill="#B9B1A3" />
      <path d="M-9.5 0.8 L-3.4 -4.4 L-1.6 -2.6 L-6 1 Z" fill="#6A737A" />
      <rect x="-2" y="3.6" width="4" height="5.4" fill="#4C4844" />
      <path d="M-6 0.6 l-0.8 -2.4 M-5 0.4 l0.4 -2.6 M4 1.6 l-0.6 -2.2 M5 1.4 l0.6 -2.4" stroke="#7E8A5A" strokeWidth="0.8" strokeLinecap="round" />
    </g>
  );
}

/* the kids playing gin on a terrace: one swings the stick, the ball is in the air */
function GinPlayers({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <path d="M-1 0 L-0.4 -5 M1.4 0 L0.8 -5" stroke="#3A3634" strokeWidth="1.1" />
      <rect x="-1.8" y="-10" width="3.6" height="5.4" rx="1" fill="#B5473C" />
      <circle cx="0" cy="-11.8" r="2" fill="#8A5A3E" />
      <path d="M1.4 -8.4 L5.6 -12.6" stroke="#6E5236" strokeWidth="1" strokeLinecap="round" />
      <circle cx="9" cy="-16" r="1.1" fill="#F4EFE4" />
      <path d="M17 0 L17.4 -5 M19.6 0 L19 -5" stroke="#3A3634" strokeWidth="1.1" />
      <rect x="16.2" y="-10" width="3.6" height="5.4" rx="1" fill="#4F6E8E" />
      <circle cx="18" cy="-11.8" r="2" fill="#C9966E" />
      <path d="M16.4 -8.6 L14.4 -6.4 M19.6 -8.6 L21.6 -10.6" stroke="#4F6E8E" strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

/* the ghughuti, flying along the path */
function Ghughuti({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-14) scale(${s})`}>
      <path d="M-4 -2 Q-6 -18 2 -27 Q2.6 -12 2 -2 Z" fill="#7E6C66" />
      <path d="M-11 1 L-26 -2.4 L-27 4.6 L-12 4.4 Z" fill="#8C7A73" />
      <path d="M-22.6 -1.6 L-27 -2.4 L-27.6 4.6 L-23.2 4 Z" fill="#3E3532" />
      <ellipse cx="0" cy="1" rx="13" ry="5.4" fill="#A9918A" />
      <ellipse cx="7.6" cy="-2.6" rx="2.8" ry="2.8" fill="#2F2A28" />
      <circle cx="6.8" cy="-3.6" r="0.5" fill="#EDE6DA" />
      <circle cx="7.6" cy="-1.6" r="0.5" fill="#EDE6DA" />
      <circle cx="6" cy="-1.8" r="0.5" fill="#EDE6DA" />
      <circle cx="12" cy="-2.6" r="4.2" fill="#B39C94" />
      <path d="M15.8 -3.4 L19 -2.4 L15.8 -1.6 Z" fill="#3A3230" />
      <circle cx="13" cy="-3.6" r="0.8" fill="#1E1916" />
      <path d="M-2 -1 Q4 -22 18 -31 Q12 -14 6 -1 Z" fill="#978279" />
      <path d="M10 -20 Q14 -26 18 -31 Q15 -22 12 -16 Z" fill="#4E423E" />
    </g>
  );
}

/* hisalu: arching thorny canes, leaves in threes, golden berries */
function Berry({ x, y, r = 4.4 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#E5A02A" />
      {[[-1.6, -1.4], [1.4, -1.6], [-1.8, 1.2], [1.6, 1.2], [0, 0]].map(([dx, dy], i) => (
        <circle key={i} cx={x + dx * (r / 4.4)} cy={y + dy * (r / 4.4)} r={r * 0.26} fill="#F7C553" />
      ))}
      <path d={`M${x - 1.4} ${y - r + 0.4} l1.4 -1.8 l1.4 1.8`} fill="none" stroke="#6D5A2E" strokeWidth="0.9" />
    </g>
  );
}
function Leaf3({ x, y, a, s = 1 }: { x: number; y: number; a: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <ellipse cx="0" cy="-8" rx="3.8" ry="7.4" fill="#6D8A4B" />
      <ellipse cx="-6" cy="-3" rx="3.2" ry="6" transform="rotate(-52 -6 -3)" fill="#62803F" />
      <ellipse cx="6" cy="-3" rx="3.2" ry="6" transform="rotate(52 6 -3)" fill="#62803F" />
      <path d="M0 -1 L0 -14 M-1.4 -1 L-9 -6 M1.4 -1 L9 -6" stroke="#9DB07E" strokeWidth="0.7" />
    </g>
  );
}

/* the foreground wall's stones */
const WALL_STONES: { x: number; y: number; w: number; h: number; c: string }[] = [];
for (let row = 0; row < 4; row++) {
  let x = -6 - rng() * 10;
  const y = 556 + row * 12;
  while (x < 140) {
    const w = 16 + rng() * 14;
    WALL_STONES.push({ x, y, w: Math.min(w, 142 - x), h: 11, c: ['#948C80', '#857D72', '#9C9488'][Math.floor(rng() * 3)] });
    x += w + 1;
  }
}

const TUFTS = Array.from({ length: 18 }, () => {
  const x = 150 + rng() * 140;
  return { x, y: yAt(FORE, x) + 10 + rng() * 80 };
});

/* the old woman: fair, a plain cotton headscarf, a washed blue blouse, a long charcoal skirt, a brown wool shawl */
const HER_SKIN = '#E2BC9C';
/* the old man: brown, a black topi, a white kurta and a grey wool waistcoat */
const HIS_SKIN = '#9C6A4A';

export default function ManaikiPeerhCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Manaiki peerh: on an overcast day in a Kumaoni village, an old woman shades her eyes and an old man sits on a stone wall with his stick, both watching a young man with a suitcase climb the stone path into the oak forest on the ridge. The wind blows through the oaks, a dove flies along the path, terraced fields and old houses, some fallen in, lie across the valley, and a hisalu bush with golden berries grows in front"
    >
      <defs>
        <linearGradient id="mp-sky" x1="0" y1="0" x2="0" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A2B1BA" />
          <stop offset="0.45" stopColor="#C6CECC" />
          <stop offset="0.8" stopColor="#E4E0CF" />
          <stop offset="1" stopColor="#EDE6D2" />
        </linearGradient>
        <radialGradient id="mp-glow">
          <stop offset="0" stopColor="#FBF1D6" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FBF1D6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mp-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EAE7DA" stopOpacity="0" />
          <stop offset="0.5" stopColor="#EAE7DA" stopOpacity="0.55" />
          <stop offset="1" stopColor="#EAE7DA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mp-oak" x1="0" y1="220" x2="0" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5E6E55" />
          <stop offset="1" stopColor="#4A5843" />
        </linearGradient>
        <linearGradient id="mp-fore" x1="0" y1="500" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#808B5D" />
          <stop offset="1" stopColor="#67724B" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#mp-sky)" />
      <circle cx="470" cy="250" r="150" fill="url(#mp-glow)" />
      <g fill="#F4F1E8" opacity="0.72">
        <ellipse cx="150" cy="182" rx="92" ry="9" />
        <ellipse cx="226" cy="175" rx="58" ry="13" />
        <ellipse cx="470" cy="158" rx="112" ry="11" />
        <ellipse cx="548" cy="150" rx="48" ry="13" />
        <ellipse cx="360" cy="206" rx="82" ry="7" />
      </g>

      {/* the far hills, across the border, and the mist between */}
      <path d={fillDown(FAR, S)} fill="#98A5AC" />
      <rect x="0" y="252" width={S} height="56" fill="url(#mp-mist)" />
      <path d={fillDown(FAR2, S)} fill="#84939A" />

      {/* the terraced fields across the valley */}
      {TERRACES.map((pts, k) => (
        <path key={`tb${k}`} d={fillDown(pts, S)} fill={TERRACE_FILLS[k % TERRACE_FILLS.length]} />
      ))}
      {TERRACES.slice(1).map((pts, k) => (
        <path key={`tw${k}`} d={line(pts)} fill="none" stroke="#858B64" strokeWidth="1.2" opacity="0.85" />
      ))}
      <TinyHouse x={118} y={onTerrace(118, 1) + 6} wall="#D8D1C2" roof="#5E6870" scale={1.4} />
      <RuinedHouse x={214} y={onTerrace(214, 2) + 3} s={1.5} />
      <RuinedHouse x={262} y={onTerrace(262, 3) + 2} s={1.35} flip />
      <GinPlayers x={150} y={onTerrace(150, 3) + 11} />

      {/* the old house behind the wall: stone, a slate roof, carved wood */}
      <g>
        <rect x="-10" y="420" width="144" height="92" fill="#9A9286" />
        {[436, 452, 468, 484, 500].map((y, i) => (
          <path key={`hc${i}`} d={`M-10 ${y} H134`} stroke="#857D72" strokeWidth="1" />
        ))}
        {[[10, 428], [62, 444], [104, 428], [30, 476], [96, 492], [118, 460]].map(([x, y], i) => (
          <rect key={`hs${i}`} x={x} y={y} width="18" height="7" fill="#A8A094" />
        ))}
        <rect x="-10" y="460" width="144" height="5" fill="#6A4A33" />
        <rect x="12" y="470" width="28" height="42" fill="#6A4A33" />
        <rect x="16" y="474" width="20" height="38" fill="#7B5A40" />
        <path d="M26 474 V512 M16 486 H36 M16 498 H36" stroke="#5E432F" strokeWidth="1" />
        <path d="M12 470 Q26 462 40 470" fill="none" stroke="#5E432F" strokeWidth="1.6" />
        {[[8, 430], [40, 430]].map(([x, y], i) => (
          <g key={`hw${i}`}>
            <rect x={x} y={y} width="18" height="20" fill="#6A4A33" />
            <rect x={x + 3} y={y + 3} width="12" height="14" fill="#2F2724" />
            <path d={`M${x + 9} ${y + 3} V${y + 17}`} stroke="#6A4A33" strokeWidth="1.4" />
          </g>
        ))}
        <path d="M-22 423 L57 382 L136 423 Z" fill="#5F6973" />
        {[392, 402, 412].map((y, i) => {
          const half = ((y - 382) / 41) * 79;
          return <path key={`sl${i}`} d={`M${57 - half} ${y} H${57 + half}`} stroke="#4E5761" strokeWidth="1.2" />;
        })}
        <path d="M-22 423 L136 423" stroke="#4A525B" strokeWidth="2.4" />
        <path d="M90 400 l-2 -4 M94 402 l1 -4 M98 404 l-1 -4" stroke="#7E8A5A" strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* the oak ridge */}
      <path d={fillDown(OAK, S)} fill="url(#mp-oak)" />
      {BACK_OAKS.map((o, i) => <OakTree key={`bo${i}`} oak={o} base="#4F5F48" light="#B4BCA8" />)}
      <ellipse cx="530" cy="304" rx="120" ry="12" transform="rotate(-26 530 304)" fill="#F1F0E8" opacity="0.22" />
      {FRONT_OAKS.map((o, i) => <OakTree key={`fo${i}`} oak={o} base="#455540" light="#AAB39E" />)}

      {/* the near ground */}
      <path d={fillDown(FORE, S)} fill="url(#mp-fore)" />
      {TUFTS.map((t, i) => (
        <path key={`tf${i}`} d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l-3 -7 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -8.5 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l3 -7`} stroke="#5E6942" strokeWidth="1.3" strokeLinecap="round" />
      ))}

      {/* the stone path, up to the crest */}
      <path d={PATH_D} fill="#B9AF9B" />
      {STONES.map((st, i) => (
        <ellipse key={`ps${i}`} cx={st.x.toFixed(1)} cy={st.y.toFixed(1)} rx={st.rx.toFixed(2)} ry={st.ry.toFixed(2)} transform={`rotate(${st.a.toFixed(1)} ${st.x.toFixed(1)} ${st.y.toFixed(1)})`} fill="#C6BDA9" stroke="#9A907C" strokeWidth="0.7" />
      ))}
      <path d={line(LEFT)} fill="none" stroke="#8F8573" strokeWidth="1.3" />
      <path d={line(RIGHT)} fill="none" stroke="#8F8573" strokeWidth="1.3" />

      {/* the one leaving, near the top, with a suitcase */}
      <g transform={`translate(${WALKER[0].toFixed(1)} ${WALKER[1].toFixed(1)}) scale(0.95)`}>
        <path d="M-1.6 0 L-1 -10 M2.2 -1 L2.6 -10" stroke="#2F3440" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-3.8 -10 L-3.2 -21 Q0 -23.4 3.4 -21 L4 -10 Z" fill="#7E9BB4" />
        <rect x="-3" y="-20" width="5.6" height="7" rx="1.2" fill="#8A6A4A" />
        <path d="M3.6 -19 L6.4 -12" stroke="#7E9BB4" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="4.6" y="-12" width="6" height="4.6" rx="0.6" fill="#5C3F2E" />
        <path d="M6.4 -12 v-1 h2.4 v1" fill="none" stroke="#3A2A20" strokeWidth="0.7" />
        <circle cx="0" cy="-25.4" r="3.1" fill="#2A2220" />
      </g>

      {/* the wind off the oaks, blowing along the path */}
      <g fill="none" stroke="#F1F1E9" strokeWidth="1.8" strokeLinecap="round" opacity="0.7">
        <path d="M296 300 Q356 286 416 296 Q448 302 454 290 Q458 280 448 281" />
        <path d="M380 384 Q450 366 520 376 Q556 382 562 368 Q565 358 555 359" />
        <path d="M196 252 Q256 240 316 248" />
        <path d="M480 226 Q528 214 584 222" />
        <path d="M262 430 Q306 418 346 424" />
      </g>
      {[[426, 280, -30, '#8A9670'], [520, 352, 20, '#BFC4B0'], [566, 344, -50, '#8A9670'], [344, 240, 40, '#BFC4B0'], [470, 296, 10, '#BFC4B0']].map(([x, y, a, c], i) => (
        <ellipse key={`lf${i}`} cx={x} cy={y} rx="3.2" ry="1.4" transform={`rotate(${a} ${x} ${y})`} fill={c as string} />
      ))}

      <Ghughuti x={312} y={214} s={1.25} />

      {/* the stone wall */}
      <rect x="-6" y="552" width="148" height="50" fill="#80786D" />
      {WALL_STONES.map((w, i) => (
        <rect key={`ws${i}`} x={w.x.toFixed(1)} y={w.y} width={w.w.toFixed(1)} height={w.h} rx="2.4" fill={w.c} stroke="#6F685E" strokeWidth="0.8" />
      ))}
      {[[-6, 30], [26, 34], [62, 28], [92, 30], [124, 20]].map(([x, w], i) => (
        <rect key={`wc${i}`} x={x} y="545" width={w} height="11" rx="3" fill="#A69E92" stroke="#7C756A" strokeWidth="0.8" />
      ))}

      {/* the old man, sitting on the wall with his stick */}
      <g transform="translate(88 548) scale(1.55)">
        <path d="M-2 -6 L20 -7" stroke="#34312F" strokeWidth="8" strokeLinecap="round" />
        <path d="M20 -7 L22 24" stroke="#34312F" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="25" cy="26" rx="6" ry="2.4" fill="#1F1B19" />
        <path d="M0 -3 L25 -4" stroke="#403C3A" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M25 -4 L27 26" stroke="#403C3A" strokeWidth="7.5" strokeLinecap="round" />
        <ellipse cx="30.6" cy="27.6" rx="6.4" ry="2.5" fill="#25201E" />
        {/* the kurta, falling over his lap */}
        <path d="M-10 -2 L-8 -50 Q2 -55 11 -50 L13 -16 Q16 -8 22 -6 L20 1 Q4 3 -10 -2 Z" fill="#E4DFD3" />
        {/* the grey wool waistcoat */}
        <path d="M-8.6 -48 Q2 -54 10.6 -49 L12 -20 Q4 -17 -8 -20 Z" fill="#4A4C52" />
        <path d="M8.4 -49 L9.6 -20" stroke="#E4DFD3" strokeWidth="1.6" />
        <path d="M-6 -30 H6" stroke="#5C5E64" strokeWidth="1" />
        {/* head, bent a little forward */}
        <rect x="0" y="-60" width="6.5" height="10" fill={HIS_SKIN} />
        <circle cx="4" cy="-66" r="9.4" fill={HIS_SKIN} />
        <path d="M13.2 -68 q2.8 2 0.3 4 Z" fill={HIS_SKIN} />
        <circle cx="-1.4" cy="-65" r="2" fill="#80533A" />
        <path d="M-5.4 -66 Q-6 -62 -4 -59 L-2.4 -60.4 Q-3.6 -63 -3.4 -66 Z" fill="#CFC9C0" />
        <circle cx="9.8" cy="-67.4" r="1" fill="#1E1916" />
        <path d="M7.8 -70.4 q2.2 -0.8 4.2 0.2" fill="none" stroke="#CFC9C0" strokeWidth="1" strokeLinecap="round" />
        <path d="M2 -61 Q4 -56 9 -56.4 Q12.6 -57 13 -60.6 Q9 -59.6 6.6 -60.4 Q4 -60 2 -61 Z" fill="#D3CDC4" opacity="0.9" />
        <path d="M8 -61.6 q3 -1.4 6.2 0 q-3 1.4 -6.2 0 Z" fill="#E2DDD5" />
        {/* the black topi */}
        <path d="M-5.6 -70.4 L-5 -77 Q4 -80.6 13 -77 L13.4 -71 Q4 -73.6 -5.6 -70.4 Z" fill="#26262A" />
        <path d="M-5.4 -72.8 Q4 -76 13.2 -73.2" stroke="#3A3A40" strokeWidth="1" fill="none" />
        {/* the stick, and his hand on it */}
        <path d="M33 -40 L41 26" stroke="#6E5236" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M5 -46 Q14 -34 32 -31" fill="none" stroke="#E4DFD3" strokeWidth="5.6" strokeLinecap="round" />
        <circle cx="34" cy="-31" r="3.3" fill={HIS_SKIN} />
      </g>

      {/* the old woman, shading her eyes to watch him go */}
      <g transform="translate(190 594) scale(1.5)">
        <ellipse cx="-4" cy="0.4" rx="6" ry="2.2" fill="#2B2624" />
        <ellipse cx="8" cy="0.4" rx="6" ry="2.2" fill="#2B2624" />
        <path d="M-13 -64 L13 -64 Q16 -32 19 -2 Q1 1 -18 -2 Q-16 -32 -13 -64 Z" fill="#4A4B5A" />
        <path d="M-6 -60 L-9 -4 M4 -60 L6 -3" stroke="#5A5B6A" strokeWidth="1.2" />
        {/* far arm, holding the shawl closed */}
        <path d="M-6 -98 Q-12 -84 -4 -74" fill="none" stroke="#6E5B4F" strokeWidth="5.4" strokeLinecap="round" />
        <path d="M-12 -62 L-10 -101 Q1 -106 11 -101 L13 -62 Z" fill="#8797A0" />
        <path d="M-12 -66 H13" stroke="#77868F" strokeWidth="1.2" />
        {/* the shawl over her shoulders, down her back */}
        <path d="M-12.5 -103 Q0 -110 11.5 -103 L10 -90 Q2 -86 -4 -80 L-10 -66 L-17 -60 L-16 -88 Z" fill="#7A6658" />
        <path d="M-14 -94 Q-6 -100 4 -98 M-15 -80 Q-10 -86 -4 -88" fill="none" stroke="#8F7A6A" strokeWidth="1.1" />
        {/* head */}
        <rect x="-1" y="-112" width="6.5" height="10" fill={HER_SKIN} />
        <circle cx="3" cy="-118" r="9.4" fill={HER_SKIN} />
        <path d="M12 -120 q2.8 2 0.3 4 Z" fill={HER_SKIN} />
        <circle cx="8.8" cy="-119.4" r="1" fill="#1E1916" />
        <path d="M6.6 -112.8 q2 0.8 3.6 -0.3" fill="none" stroke="#A86F58" strokeWidth="1" strokeLinecap="round" />
        <path d="M5.4 -116.4 q1.4 1.4 0.8 3" fill="none" stroke="#C99A7C" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M-4 -124 Q2 -127 8 -125 L7 -123 Q2 -124.6 -3 -122 Z" fill="#CFC9C0" />
        {/* a plain cotton headscarf, tied at the back */}
        <path d="M-7.6 -114 Q-9 -128.6 3 -129 Q13.6 -128.4 12.8 -121.6 Q8 -125.4 1 -124.6 Q-4 -123.6 -5 -116 L-9 -104 L-13.6 -107 Z" fill="#E6E0D2" />
        <path d="M-8 -118 L-14.6 -110 L-11.4 -107.6 Z" fill="#D3CCBC" />
        {/* near arm up, her hand over her eyes */}
        <path d="M6 -100 Q17 -103 15.4 -119" fill="none" stroke="#8797A0" strokeWidth="5.4" strokeLinecap="round" />
        <ellipse cx="13.4" cy="-123" rx="5.2" ry="2.2" transform="rotate(-12 13.4 -123)" fill={HER_SKIN} />
      </g>

      {/* hisalu, in front */}
      <g fill="none" stroke="#7C4A3C" strokeWidth="2.4" strokeLinecap="round">
        <path d="M8 602 Q4 560 30 532 Q48 516 72 522" />
        <path d="M30 602 Q34 566 58 548 Q74 538 88 546" />
        <path d="M-4 592 Q12 552 -2 520" />
        <path d="M232 602 Q228 574 246 558 Q258 550 270 554" />
      </g>
      <g stroke="#7C4A3C" strokeWidth="1" strokeLinecap="round">
        <path d="M18 546 l-3 -2 M40 527 l-1 -3 M48 560 l-3 -1 M66 541 l0 -3 M10 572 l-3 0 M238 572 l-3 -1 M254 554 l0 -3" />
      </g>
      <Leaf3 x={22} y={546} a={-30} />
      <Leaf3 x={46} y={528} a={20} s={0.9} />
      <Leaf3 x={64} y={540} a={60} s={0.85} />
      <Leaf3 x={44} y={566} a={-60} s={0.9} />
      <Leaf3 x={4} y={544} a={-10} s={0.8} />
      <Leaf3 x={14} y={578} a={-70} s={0.9} />
      <Leaf3 x={240} y={568} a={-40} s={0.85} />
      <Leaf3 x={262} y={556} a={30} s={0.75} />
      {[[32, 533], [37, 539], [27, 541], [72, 523, 4], [78, 529, 3.8], [88, 546, 4], [82, 552, 3.6], [54, 553], [59, 559, 3.8], [10, 561], [-1, 522, 4], [5, 528, 3.6], [250, 558, 3.8], [258, 553, 3.6], [270, 555, 3.4], [236, 578, 3.6]].map(([x, y, r], i) => (
        <Berry key={`hb${i}`} x={x} y={y} r={r} />
      ))}

      <CoverTitle lines={['Manaiki peerh']} overline="KUMAONI" color="#22303A" overlineColor="#4C5C66" />
    </svg>
  );
}
