import type { ComponentType } from 'react';
import { fillDown, ridge, seeded, type Pt } from '@/lib/landscape';
import { Eyes } from '../TaleEyes';

/**
 * The pictures for Pokhu Veer's story, one per chapter. He is never drawn:
 * nobody is allowed to see him. Where the story has him, there is only a
 * storm on the mountain across, and eyes in it.
 *
 * Portrait pictures are 520 × 640; the ridge is a wide 1200 × 560.
 * Gradient ids carry a prefix per picture, since they share one page.
 */

type ArtProps = { className?: string };

/* ---------- shared pieces ---------- */

/** A tapering ribbon along a quadratic curve: mist arms, claws */
function ribbon(p0: Pt, c: Pt, p1: Pt, w0: number, tip = 0.6): string {
  const side: Pt[] = [];
  const back: Pt[] = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const u = 1 - t;
    const x = u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0];
    const y = u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1];
    const dx = 2 * u * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
    const dy = 2 * u * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
    const l = Math.hypot(dx, dy) || 1;
    const hw = (w0 * Math.pow(u, 0.85) + tip) / 2;
    side.push([x - (dy / l) * hw, y + (dx / l) * hw]);
    back.push([x + (dy / l) * hw, y - (dx / l) * hw]);
  }
  return `M${[...side, ...back.reverse()].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;
}

/** A point, and the direction, a fraction t along a quadratic */
function along(p0: Pt, c: Pt, p1: Pt, t: number) {
  const u = 1 - t;
  const x = u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0];
  const y = u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1];
  const dx = 2 * u * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
  const dy = 2 * u * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
  return { x, y, a: (Math.atan2(dy, dx) * 180) / Math.PI };
}

/** A storm cloud as heaped blobs: lit rims, a body, darker hollows */
type Blob = { x: number; y: number; r: number };
function heap(rng: () => number, cx: number, cy: number, rx: number, ry: number, n: number, rMin: number, rMax: number): Blob[] {
  return Array.from({ length: n }, () => {
    const a = rng() * Math.PI * 2;
    const d = Math.sqrt(rng());
    return { x: cx + Math.cos(a) * d * rx, y: cy + Math.sin(a) * d * ry, r: rMin + rng() * (rMax - rMin) };
  });
}
function Storm({ blobs, rim, body, hollow }: { blobs: Blob[]; rim: string; body: string; hollow: string }) {
  return (
    <g>
      {blobs.map((b, i) => <circle key={`r${i}`} cx={b.x.toFixed(1)} cy={(b.y - 4).toFixed(1)} r={b.r.toFixed(1)} fill={rim} />)}
      {blobs.map((b, i) => <circle key={`b${i}`} cx={b.x.toFixed(1)} cy={b.y.toFixed(1)} r={(b.r * 0.97).toFixed(1)} fill={body} />)}
      {blobs.filter((_, i) => i % 3 === 0).map((b, i) => <circle key={`h${i}`} cx={(b.x + 4).toFixed(1)} cy={(b.y + 8).toFixed(1)} r={(b.r * 0.62).toFixed(1)} fill={hollow} opacity="0.85" />)}
    </g>
  );
}

/* The Brahmin from Gundiyat, as a silhouette. Facing right; feet at (0, 0). */
const BRAHMIN_BODY =
  'M-12 0 L-9 -52 Q-17 -60 -15 -82 Q-13 -98 0 -102 Q-6 -108 -4 -116 Q0 -126 9 -124 Q17 -122 16 -114 Q15 -107 9 -102 Q18 -98 20 -86 L17 -54 L14 0 L6 0 L4 -42 L-2 0 Z';
const BRAHMIN_NOSE = 'M16.2 -116 l3 2.4 l-3 1.2 Z';

/* ---------- I. The demon of the ridge ---------- */

const r1 = seeded(2101);
const R1_STARS = Array.from({ length: 46 }, () => ({ x: r1() * 520, y: r1() * 250, r: 0.4 + r1() * 0.9, o: 0.25 + r1() * 0.5 }));
const R1_FAR = ridge([[0, 430], [90, 410], [180, 424], [260, 404], [340, 420], [420, 410]], 10, 3, 2102);
const R1_MTN = ridge([[150, 640], [210, 480], [262, 392], [318, 318], [372, 268], [424, 248], [478, 262], [520, 284]], 10, 5, 2103);
const R1_STORM = heap(r1, 410, 196, 150, 92, 44, 24, 54);
const R1_NEAR = ridge([[0, 540], [50, 520], [110, 494], [160, 480], [200, 486], [240, 512], [290, 560], [330, 640]], 8, 3, 2105);
const R1_VILLAGE = ridge([[0, 600], [90, 588], [180, 594], [270, 610], [340, 640]], 10, 2, 2107);
const R1_HOUSES: [number, number, boolean][] = [[34, 586, true], [66, 580, true], [98, 583, true], [132, 588, false], [166, 590, true], [200, 595, true]];

function RidgeArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 520 640" role="img" aria-label="Night over the valley. On the mountain across, a storm has settled, and in it two ember eyes are open, with smaller eyes in the mist around them. Arms of mist reach down toward the village, where the lamps are lit. On the near ridge stands the stone where the offering was made.">
      <defs>
        <linearGradient id="tr-sky" x1="0" y1="0" x2="0" y2="470" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0A0E18" />
          <stop offset="0.6" stopColor="#18203A" />
          <stop offset="1" stopColor="#2B3456" />
        </linearGradient>
        <linearGradient id="tr-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A5678" stopOpacity="0" />
          <stop offset="0.5" stopColor="#4A5678" stopOpacity="0.42" />
          <stop offset="1" stopColor="#4A5678" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="520" height="640" fill="url(#tr-sky)" />
      {R1_STARS.map((s, i) => <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#E8E4D6" opacity={s.o.toFixed(2)} />)}
      <circle cx="92" cy="100" r="17" fill="#E9E2C8" />
      <circle cx="100" cy="94" r="16" fill="#0D1221" />

      <path d={fillDown(R1_FAR, 640)} fill="#1A2036" />
      <rect x="0" y="380" width="520" height="110" fill="url(#tr-mist)" />
      <path d={fillDown(R1_MTN, 640)} fill="#121827" />

      {/* the storm on the mountain across, and the arms of mist it sends down */}
      <path d={ribbon([330, 252], [200, 300], [168, 436], 34)} fill="#1B2234" opacity="0.94" />
      <path d={ribbon([304, 284], [252, 360], [232, 486], 26)} fill="#1B2234" opacity="0.9" />
      <path d={ribbon([370, 284], [300, 400], [300, 520], 22)} fill="#182032" opacity="0.88" />
      <Storm blobs={R1_STORM} rim="#2D3652" body="#1C2336" hollow="#141A2A" />
      <Eyes x={404} y={196} w={20} />
      <Eyes x={318} y={250} w={6} opacity={0.6} delay={2.2} />
      <Eyes x={474} y={150} w={5} opacity={0.5} delay={4.1} />
      <Eyes x={352} y={140} w={4} opacity={0.42} delay={5.3} />
      <Eyes x={456} y={262} w={5} opacity={0.46} delay={1.3} />

      {/* the near ridge, and the stone */}
      <path d={fillDown(R1_NEAR, 640)} fill="#0B0F18" />
      <path d="M146 483 Q147 465 160 462 Q173 465 175 483 Z" fill="#111722" />
      <path d="M150 468 Q160 461 170 468" fill="none" stroke="#2C3552" strokeWidth="1.4" />

      {/* the village, its lamps lit, and the path up to the stone */}
      <path d={fillDown(R1_VILLAGE, 640)} fill="#080B12" />
      <path d="M150 586 Q118 560 130 530 Q144 500 158 485" fill="none" stroke="#36405E" strokeWidth="1.4" strokeDasharray="2 4" />
      {R1_HOUSES.map(([x, y, lit], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(1.4)`}>
          {lit ? <circle cx="0" cy="5" r="6" fill="#F3B35B" opacity="0.22" /> : null}
          <rect x="-7" y="0" width="14" height="9" fill="#1A2030" />
          <path d="M-9.5 0.5 L0 -6 L9.5 0.5 Z" fill="#0D1119" />
          <rect x="-2" y="3.5" width="4" height="4" fill={lit ? '#F3B35B' : '#0D1119'} />
        </g>
      ))}
    </svg>
  );
}

/* ---------- II. Whose turn it was ---------- */

/* the family, as silhouettes; feet at (0, 0) */
/* kneeling, bent forward, her face in her hands, her headscarf down her back */
const MOTHER = [
  'M-40 0 Q-42 -20 -26 -26 L26 -26 Q36 -22 36 0 Z',
  'M-26 -24 Q-30 -56 -12 -78 Q0 -86 12 -76 Q20 -60 18 -26 Z',
  'M6 -82 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 Z',
  'M8 -93 Q-6 -97 -14 -80 Q-24 -62 -32 -38 L-25 -36 Q-16 -60 -4 -75 Z',
  'M2 -70 Q16 -58 28 -71 L30 -80 Q20 -69 8 -77 Z',
  'M23 -80 a6.4 8.4 0 1 0 12.8 0 a6.4 8.4 0 1 0 -12.8 0 Z',
].join(' ');
const SON =
  'M-20 0 L-22 -14 Q-24 -24 -14 -28 L-8 -30 Q-12 -40 -6 -52 Q0 -60 8 -58 Q16 -56 16 -46 Q16 -38 10 -34 Q22 -30 24 -16 L26 0 Z M-8 -50 l-3 2 l3 1.4 Z';
const FATHER =
  'M-14 0 L-12 -60 Q-20 -70 -18 -96 Q-16 -116 0 -120 L4 -122 Q-2 -130 2 -140 Q8 -150 16 -146 Q24 -142 22 -132 Q20 -124 14 -122 Q20 -116 20 -100 L18 -62 L14 0 L4 0 L2 -50 L-4 0 Z M16 -118 Q30 -110 26 -132 L22 -134 Q22 -118 14 -122 Z M3 -146 Q12 -155 23 -146 L21 -142 Q12 -147 5 -142 Z';
const GUEST_BAG = 'M-16 -96 Q-34 -90 -32 -66 Q-30 -56 -18 -58 Z M-14 -100 L8 -122';

const LAMP: Pt = [232, 552];
const shadowOf = (sx: number, sy: number) => `translate(${LAMP[0]} ${LAMP[1]}) scale(${sx} ${sy}) translate(${-LAMP[0]} ${-LAMP[1]})`;
const r2 = seeded(2201);
const R2_STARS = Array.from({ length: 14 }, () => ({ x: 390 + r2() * 90, y: 212 + r2() * 200, r: 0.5 + r2() * 0.8 }));

function SorrowArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 520 640" role="img" aria-label="Inside the house at Naitwar, by the light of one lamp on the floor. The mother sits bent over with her face in her hands, her son beside her, and the father stands behind with his head bowed. Their shadows climb the wooden wall. In the doorway, against the night, stands the guest from Gundiyat with his bag on his shoulder. Through the small window, two eyes are watching.">
      <defs>
        <radialGradient id="ts-wall" cx={LAMP[0]} cy={LAMP[1]} r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#E3A250" />
          <stop offset="0.22" stopColor="#A8682E" />
          <stop offset="0.5" stopColor="#4A2C16" />
          <stop offset="1" stopColor="#160E08" />
        </radialGradient>
        <linearGradient id="ts-night" x1="0" y1="204" x2="0" y2="542" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0E1528" />
          <stop offset="1" stopColor="#26345A" />
        </linearGradient>
        <radialGradient id="ts-flame">
          <stop offset="0" stopColor="#FFD98A" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFD98A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="520" height="640" fill="url(#ts-wall)" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${18 + i * 38} 134 V540`} stroke="#1E130B" strokeWidth="1.2" opacity="0.35" />
      ))}
      <rect x="0" y="0" width="520" height="112" fill="#120B06" />
      <rect x="0" y="112" width="520" height="22" fill="#24170D" />
      {Array.from({ length: 20 }, (_, i) => (
        <path key={i} d={`M${14 + i * 26} 123 l6 -6 l6 6 l-6 6 Z`} fill="#3A2615" />
      ))}

      {/* their shadows, thrown up the wall by the lamp */}
      <g fill="#0C0704" opacity="0.36">
        <path d={FATHER} transform={`${shadowOf(1.7, 1.55)} translate(70 552) scale(1.25)`} />
        <path d={MOTHER} transform={`${shadowOf(1.8, 1.65)} translate(165 556) scale(1.15)`} />
        <path d={SON} transform={`${shadowOf(1.8, 1.65)} translate(296 556) scale(1.1)`} />
      </g>

      {/* the small window, and what looks in through it */}
      <rect x="56" y="196" width="78" height="72" fill="#24170D" />
      <rect x="64" y="204" width="62" height="56" fill="#0C1222" />
      <Eyes x={95} y={230} w={5.4} delay={1.6} />
      {[80, 95, 110].map((x) => <rect key={x} x={x - 2} y="204" width="4" height="56" fill="#24170D" />)}

      {/* the doorway, and the night outside */}
      <rect x="372" y="190" width="126" height="352" fill="#2A1B0F" />
      <rect x="386" y="204" width="98" height="338" fill="url(#ts-night)" />
      {R2_STARS.map((s, i) => <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#E8E4D6" opacity="0.7" />)}
      <path d="M386 474 L408 458 L430 466 L452 448 L484 462 V542 H386 Z" fill="#0A0F1C" />

      {/* the floor */}
      <rect x="0" y="540" width="520" height="100" fill="#1E140C" />
      <ellipse cx={LAMP[0]} cy={LAMP[1] + 6} rx="210" ry="32" fill="#E3A250" opacity="0.22" />

      {/* the family */}
      <path d={FATHER} transform="translate(70 552) scale(1.25)" fill="#120A05" />
      <path d={MOTHER} transform="translate(165 556) scale(1.15)" fill="#140B06" />
      <path d={SON} transform="translate(296 556) scale(1.1)" fill="#140B06" />

      {/* the guest, in the doorway, facing in */}
      <g transform="translate(432 542) scale(-1.06 1.06)" fill="#070A12">
        <path d={BRAHMIN_BODY} />
        <path d={BRAHMIN_NOSE} />
        <path d={GUEST_BAG} stroke="#070A12" strokeWidth="2.4" />
      </g>

      {/* the lamp */}
      <circle cx={LAMP[0]} cy={LAMP[1] - 14} r="70" fill="url(#ts-flame)" />
      <path d={`M${LAMP[0] - 18} ${LAMP[1]} Q${LAMP[0]} ${LAMP[1] + 14} ${LAMP[0] + 18} ${LAMP[1]} Q${LAMP[0] + 8} ${LAMP[1] - 6} ${LAMP[0]} ${LAMP[1] - 6} Q${LAMP[0] - 8} ${LAMP[1] - 6} ${LAMP[0] - 18} ${LAMP[1]} Z`} fill="#6E3F1F" />
      <path d={`M${LAMP[0]} ${LAMP[1] - 4} Q${LAMP[0] - 7} ${LAMP[1] - 15} ${LAMP[0]} ${LAMP[1] - 31} Q${LAMP[0] + 7} ${LAMP[1] - 15} ${LAMP[0]} ${LAMP[1] - 4} Z`} fill="#FFD27A" />
      <path d={`M${LAMP[0]} ${LAMP[1] - 6} Q${LAMP[0] - 3} ${LAMP[1] - 13} ${LAMP[0]} ${LAMP[1] - 21} Q${LAMP[0] + 3} ${LAMP[1] - 13} ${LAMP[0]} ${LAMP[1] - 6} Z`} fill="#FFF4CF" />
    </svg>
  );
}

/* ---------- III. A handful of mustard seed ---------- */

const r3 = seeded(2301);
const SEED_TONES = ['#C08A2C', '#A66F1E', '#D9A23A', '#8C5A18', '#B37B24'];
const R3_SEEDS = Array.from({ length: 96 }, (_, i) => {
  const a = r3() * Math.PI * 2;
  const d = Math.sqrt(r3());
  const layer = i < 60 ? 1 : 0.62;
  return { x: 262 + Math.cos(a) * d * 50 * layer, y: 404 + Math.sin(a) * d * 26 * layer - (1 - layer) * 10, r: 3 + r3() * 1.1, c: SEED_TONES[Math.floor(r3() * SEED_TONES.length)] };
});
const R3_FALLING = Array.from({ length: 9 }, (_, i) => ({ x: 338 + i * 3 + r3() * 16, y: 440 + i * 20 + r3() * 10, r: 2.6 + r3() * 0.8 }));

/* a finger as a capsule, from its base up to its tip, leaning by `a` degrees */
function Finger({ x, base, tip, w, a, skin, crease }: { x: number; base: number; tip: number; w: number; a: number; skin: string; crease: string }) {
  const h = base - tip;
  return (
    <g transform={`rotate(${a} ${x} ${base})`}>
      <rect x={x - w / 2} y={tip} width={w} height={h} rx={w / 2} fill={skin} />
      <path d={`M${x - w * 0.3} ${tip + h * 0.36} q${w * 0.3} ${w * 0.16} ${w * 0.6} 0 M${x - w * 0.32} ${tip + h * 0.66} q${w * 0.32} ${w * 0.18} ${w * 0.64} 0`} fill="none" stroke={crease} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function MustardSprig({ x, y, s, a }: { x: number; y: number; s: number; a: number }) {
  const flowers: Pt[] = [[0, -60], [-12, -48], [10, -44], [-4, -34], [14, -66]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 0 Q-2 -30 0 -60 M0 -30 Q-8 -40 -12 -48 M0 -24 Q8 -34 10 -44 M0 -50 Q8 -58 14 -66" fill="none" stroke="#5E7A3A" strokeWidth="2" strokeLinecap="round" />
      <path d="M0 -8 Q-14 -14 -18 -26 Q-6 -22 0 -12 Z" fill="#5E7A3A" />
      {flowers.map(([fx, fy], i) => (
        <g key={i} transform={`translate(${fx} ${fy})`}>
          {[0, 90, 180, 270].map((r) => <ellipse key={r} cx="0" cy="-3.6" rx="2.4" ry="3.6" transform={`rotate(${r + 45})`} fill="#E8C53A" />)}
          <circle r="1.6" fill="#C99A1E" />
        </g>
      ))}
    </g>
  );
}

function SeedsArt({ className }: ArtProps) {
  const skin = '#D8A881';
  const crease = '#B27D57';
  return (
    <svg className={className} viewBox="0 0 520 640" role="img" aria-label="A close view of the guest's open hand, a red and yellow thread tied at the wrist, holding a small heap of mustard seeds that glow faintly gold. A few seeds fall from the edge of his palm. Sprigs of yellow mustard flowers frame the dark.">
      <defs>
        <radialGradient id="tm-bg" cx="250" cy="330" r="430" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3B2A17" />
          <stop offset="0.6" stopColor="#1A120B" />
          <stop offset="1" stopColor="#0C0806" />
        </radialGradient>
        <radialGradient id="tm-glow">
          <stop offset="0" stopColor="#F2C04E" stopOpacity="0.4" />
          <stop offset="1" stopColor="#F2C04E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="520" height="640" fill="url(#tm-bg)" />
      <circle cx="262" cy="400" r="170" fill="url(#tm-glow)" />

      <MustardSprig x={40} y={640} s={1.5} a={14} />
      <MustardSprig x={86} y={650} s={1.2} a={-8} />
      <MustardSprig x={500} y={0} s={1.4} a={196} />
      <MustardSprig x={456} y={-10} s={1.1} a={170} />

      {/* the wrist and the thread on it */}
      <path d="M206 640 L212 498 L314 498 L320 640 Z" fill={skin} />
      <path d="M298 500 L312 640 L320 640 L314 498 Z" fill="#C4936C" />
      <path d="M208 522 Q262 532 318 522" fill="none" stroke="#B8323A" strokeWidth="5" />
      <path d="M208 530 Q262 540 318 530" fill="none" stroke="#E3B23C" strokeWidth="2.6" />
      <path d="M208 536 Q262 546 318 536" fill="none" stroke="#B8323A" strokeWidth="2.6" />

      {/* the thumb and fingers, then the palm over their bases */}
      <g transform="rotate(-34 208 426)">
        <rect x="189" y="312" width="38" height="114" rx="19" fill={skin} />
        <path d="M196 352 q12 6 24 0" fill="none" stroke={crease} strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <Finger x={216} base={336} tip={196} w={34} a={-6} skin={skin} crease={crease} />
      <Finger x={253} base={324} tip={166} w={36} a={-1} skin={skin} crease={crease} />
      <Finger x={290} base={328} tip={184} w={34} a={4} skin={skin} crease={crease} />
      <Finger x={323} base={346} tip={228} w={28} a={10} skin={skin} crease={crease} />
      <path d="M206 504 Q194 440 198 380 Q200 340 214 322 L334 330 Q346 362 342 420 Q337 472 316 504 Z" fill={skin} />
      <path d="M322 336 Q346 362 342 420 Q337 472 316 504 L304 504 Q324 470 328 420 Q332 370 318 338 Z" fill="#C4936C" />
      <path d="M214 362 Q236 420 224 480" fill="none" stroke="#B9845C" strokeWidth="1.6" opacity="0.7" />
      <path d="M220 350 Q272 338 332 354" fill="none" stroke="#B9845C" strokeWidth="1.6" opacity="0.7" />

      {/* the seeds */}
      <ellipse cx="262" cy="414" rx="56" ry="18" fill="#9C6E48" opacity="0.45" />
      {R3_SEEDS.map((s, i) => (
        <g key={i}>
          <circle cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill={s.c} />
          <circle cx={(s.x - s.r * 0.35).toFixed(1)} cy={(s.y - s.r * 0.35).toFixed(1)} r={(s.r * 0.32).toFixed(2)} fill="#F4D892" opacity="0.8" />
        </g>
      ))}
      {R3_FALLING.map((s, i) => (
        <g key={i}>
          <circle cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={(s.r * 2.8).toFixed(1)} fill="#F2C04E" opacity="0.14" />
          <circle cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#D9A23A" />
        </g>
      ))}
    </svg>
  );
}

/* ---------- IV. On the ridge (wide) ---------- */

const r4 = seeded(2401);
const R4_STARS = Array.from({ length: 70 }, () => ({ x: r4() * 620, y: r4() * 280, r: 0.4 + r4() * 0.9, o: 0.2 + r4() * 0.45 }));
const R4_NEAR = ridge([[0, 430], [110, 392], [200, 364], [262, 348], [300, 344], [344, 350], [400, 376], [470, 420], [540, 480], [600, 560]], 8, 2, 2403);
const R4_MTN = ridge([[600, 560], [660, 460], [730, 360], [800, 290], [870, 252], [940, 246], [1010, 270], [1090, 310], [1200, 326]], 10, 5, 2405);
const R4_STORM = heap(r4, 916, 176, 270, 118, 74, 28, 62);
const HAND: Pt = [351, 227];
const TENDRILS: { p0: Pt; c: Pt; p1: Pt; w: number }[] = [
  { p0: [800, 150], c: [650, 40], p1: [520, 150], w: 30 },
  { p0: [760, 200], c: [600, 120], p1: [470, 232], w: 40 },
  { p0: [740, 262], c: [600, 300], p1: [452, 300], w: 46 },
  { p0: [770, 304], c: [640, 404], p1: [484, 372], w: 36 },
];
const R4_SPARKS = Array.from({ length: 44 }, () => {
  const a = (-58 + r4() * 92) * (Math.PI / 180);
  const d = 22 + r4() * 190;
  return { x: HAND[0] + Math.cos(a) * d, y: HAND[1] + Math.sin(a) * d * 0.8, r: 1 + r4() * 1.8 };
});

function BindingArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The top of the ridge at night. From the mountain across, a storm rises with huge ember eyes and many smaller eyes, and long clawed arms of mist reach across the gulf. On the near ridge the Brahmin stands with his arm thrown out, scattering mustard seed that flies glowing toward the arms, and rings of gold close around each one.">
      <defs>
        <linearGradient id="tb-sky" x1="0" y1="0" x2="0" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#04060B" />
          <stop offset="0.7" stopColor="#10172A" />
          <stop offset="1" stopColor="#1A2340" />
        </linearGradient>
        <linearGradient id="tb-gulf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2C3656" stopOpacity="0" />
          <stop offset="0.6" stopColor="#2C3656" stopOpacity="0.5" />
          <stop offset="1" stopColor="#2C3656" stopOpacity="0.2" />
        </linearGradient>
        <radialGradient id="tb-hand">
          <stop offset="0" stopColor="#F5C94F" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F5C94F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="560" fill="url(#tb-sky)" />
      {R4_STARS.map((s, i) => <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#E8E4D6" opacity={s.o.toFixed(2)} />)}
      <path d="M1130 0 L1112 46 L1126 52 L1096 112 L1108 116 L1072 176" fill="none" stroke="#A8BCEB" strokeWidth="2" opacity="0.34" />

      <path d={fillDown(R4_MTN, 560)} fill="#0D1220" />
      <rect x="380" y="330" width="820" height="230" fill="url(#tb-gulf)" />

      {/* the arms of mist, with claws, reaching for him */}
      {TENDRILS.map((t, i) => {
        const end = along(t.p0, t.c, t.p1, 1);
        const rad = (end.a * Math.PI) / 180;
        return (
          <g key={i} fill="#2A3354">
            <path d={ribbon(t.p0, t.c, t.p1, t.w + 6, 9)} fill="#3A4670" opacity="0.55" />
            <path d={ribbon(t.p0, t.c, t.p1, t.w, 7)} />
            {[-34, -6, 26].map((d) => {
              const b = rad + (d * Math.PI) / 180;
              const tip: Pt = [t.p1[0] + Math.cos(b) * 26, t.p1[1] + Math.sin(b) * 26];
              const mid: Pt = [t.p1[0] + Math.cos(b - 0.3) * 14, t.p1[1] + Math.sin(b - 0.3) * 14];
              return <path key={d} d={ribbon(t.p1, mid, tip, 6, 0.4)} />;
            })}
          </g>
        );
      })}
      <Storm blobs={R4_STORM} rim="#283150" body="#1A2133" hollow="#0D111D" />
      <Eyes x={908} y={172} w={30} />
      <Eyes x={760} y={232} w={9} opacity={0.7} delay={2.6} />
      <Eyes x={1046} y={118} w={8} opacity={0.6} delay={4.4} />
      <Eyes x={824} y={108} w={6} opacity={0.5} delay={1.1} />
      <Eyes x={1104} y={240} w={7} opacity={0.55} delay={3.3} />
      <Eyes x={984} y={282} w={6} opacity={0.5} delay={5.6} />
      <Eyes x={700} y={168} w={5} opacity={0.4} delay={0.6} />

      {/* the seed, flung, and the rings of gold it closes around each arm */}
      {TENDRILS.map((t, i) =>
        [0.78, 0.9].map((k) => {
          const p = along(t.p0, t.c, t.p1, k);
          const hw = (t.w * Math.pow(1 - k, 0.85) + 7) / 2;
          return (
            <g key={`${i}-${k}`}>
              <path d={`M${HAND[0]} ${HAND[1]} Q${((HAND[0] + p.x) / 2).toFixed(1)} ${(Math.min(HAND[1], p.y) - 40 + i * 18).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`} fill="none" stroke="#F5C94F" strokeWidth="1.6" strokeDasharray="0.1 7" strokeLinecap="round" opacity="0.85" />
              <ellipse cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} rx={(hw + 5).toFixed(1)} ry="4.2" transform={`rotate(${(p.a + 90).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})`} fill="none" stroke="#F5C94F" strokeWidth="9" opacity="0.18" />
              <ellipse cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} rx={(hw + 5).toFixed(1)} ry="4.2" transform={`rotate(${(p.a + 90).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})`} fill="none" stroke="#F8D46A" strokeWidth="2.6" />
            </g>
          );
        }),
      )}
      {R4_SPARKS.map((s, i) => (
        <g key={i}>
          <circle cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={(s.r * 3).toFixed(1)} fill="#F5C94F" opacity="0.12" />
          <circle cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="#F8D46A" />
        </g>
      ))}

      {/* the near ridge, and the Brahmin on it, his shawl blown back */}
      <path d={fillDown(R4_NEAR, 560)} fill="#06080D" />
      <circle cx={HAND[0]} cy={HAND[1]} r="64" fill="url(#tb-hand)" />
      <g transform="translate(300 344) scale(1.1)" fill="#06080D">
        <path d="M-6 -98 Q-30 -96 -56 -80 Q-42 -82 -36 -76 Q-48 -70 -60 -56 Q-34 -64 -14 -70 Z" />
        <path d={BRAHMIN_BODY} />
        <path d={BRAHMIN_NOSE} />
        <path d="M13 -94 Q30 -102 46 -108 L47.6 -102.6 Q32 -94 17 -84 Z" />
      </g>
    </svg>
  );
}

/* ---------- V. Two promises ---------- */

const r5 = seeded(2501);
const R5_FAR = ridge([[0, 380], [120, 362], [240, 378], [360, 360], [520, 372]], 10, 3, 2502);
const R5_MTN = ridge([[180, 640], [240, 500], [300, 420], [360, 372], [420, 352], [470, 360], [520, 374]], 10, 4, 2503);
const R5_MIST = heap(r5, 420, 352, 118, 22, 30, 14, 28);
const R5_NEAR = ridge([[0, 520], [70, 500], [140, 488], [200, 494], [250, 520], [300, 570], [330, 640]], 8, 3, 2505);

function PromiseArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 520 640" role="img" aria-label="First light over the ridge. The storm has sunk low onto the mountain across and lies bound in bands of gold, its eyes half shut. On the near ridge, beside the stone, the Brahmin stands with his hands joined.">
      <defs>
        <linearGradient id="tp-sky" x1="0" y1="0" x2="0" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#272B45" />
          <stop offset="0.35" stopColor="#6F5A7E" />
          <stop offset="0.7" stopColor="#D9907E" />
          <stop offset="1" stopColor="#F5CF9C" />
        </linearGradient>
        <radialGradient id="tp-sun">
          <stop offset="0" stopColor="#FFE6B0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFE6B0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="520" height="640" fill="url(#tp-sky)" />
      {[-62, -38, -14, 10, 34].map((a) => (
        <path key={a} d="M0 0 L-7 -420 L7 -420 Z" transform={`translate(330 398) rotate(${a})`} fill="#FFE9C0" opacity="0.12" />
      ))}
      <circle cx="330" cy="398" r="190" fill="url(#tp-sun)" />
      <path d="M112 214 q8 -7 14 0 q6 -7 14 0 M150 190 q6 -5 11 0 q5 -5 11 0" fill="none" stroke="#3A2E46" strokeWidth="1.8" strokeLinecap="round" />

      <path d={fillDown(R5_FAR, 640)} fill="#8E6E80" />
      <path d={fillDown(R5_MTN, 640)} fill="#4A3A52" />

      {/* the storm, sunk low and bound */}
      <Storm blobs={R5_MIST} rim="#6A5470" body="#3E3049" hollow="#33283D" />
      {['M296 362 Q420 326 520 350', 'M306 340 Q420 312 520 334', 'M318 372 Q430 352 520 368'].map((d) => (
        <path key={d} d={d} fill="none" stroke="#F5C94F" strokeWidth="2.2" opacity="0.9" />
      ))}
      <Eyes x={424} y={342} w={12} open={0.34} opacity={0.75} blink={false} />

      {/* the near ridge, the stone, and the Brahmin with his hands joined */}
      <path d={fillDown(R5_NEAR, 640)} fill="#2A2234" />
      <path d="M180 494 Q182 480 192 478 Q203 480 205 494 Z" fill="#231C2C" />
      <g transform="translate(132 490) scale(1.02)" fill="#1A1424">
        <path d={BRAHMIN_BODY} />
        <path d={BRAHMIN_NOSE} />
        <path d="M10 -88 Q22 -82 22 -70 L20 -64 L14 -66 Q16 -76 8 -80 Z M20 -66 L24 -84 L26 -82 L22 -64 Z" />
      </g>
    </svg>
  );
}

/* ---------- VI. The god nobody sees ---------- */

const GOLD = '#D9A53A';
const GOLD_LIGHT = '#EDC765';
const GOLD_SHADE = '#B07F24';

function Lion({ x, y, s, flip }: { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-34 0 Q-38 -30 -24 -46 Q-10 -56 6 -52 L14 -40 Q20 -20 22 0 Z" fill="#E6DBC1" />
      <path d="M-30 -8 Q-44 -6 -42 -24 Q-40 -30 -36 -28" fill="none" stroke="#D3C29A" strokeWidth="3" strokeLinecap="round" />
      <rect x="9" y="-36" width="9" height="36" rx="3" fill="#E6DBC1" />
      <rect x="21" y="-34" width="9" height="34" rx="3" fill="#DCCFB2" />
      <ellipse cx="14" cy="-1.6" rx="7" ry="3" fill="#D3C29A" />
      <ellipse cx="26" cy="-1.6" rx="7" ry="3" fill="#CDBD96" />
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return <circle key={i} cx={(18 + Math.cos(a) * 19).toFixed(1)} cy={(-66 + Math.sin(a) * 19).toFixed(1)} r="8" fill="#D3C29A" />;
      })}
      <circle cx="18" cy="-66" r="20" fill="#D9C9A2" />
      <circle cx="24" cy="-64" r="13" fill="#E9DFC6" />
      <ellipse cx="33" cy="-60" rx="7" ry="5.6" fill="#EFE7D2" />
      <path d="M36 -63 l3 1.6 l-3 1.6 Z" fill="#8C6A3A" />
      <circle cx="27.6" cy="-69" r="1.6" fill="#5A4426" />
      <path d="M26 -54 q4 2 8 0" fill="none" stroke="#B9A57C" strokeWidth="1.2" />
    </g>
  );
}

function TempleArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 520 640" role="img" aria-label="The arched doorway of the Pokhu Devta Temple at Naitwar, painted red, green and gold, with two brass bells hanging in it and a lion on a white plinth either side. Inside the door is only darkness, and far within it one small lamp.">
      <defs>
        <linearGradient id="tt-dark" x1="0" y1="170" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#040507" />
          <stop offset="0.72" stopColor="#0A0907" />
          <stop offset="1" stopColor="#221B12" />
        </linearGradient>
        <radialGradient id="tt-lamp">
          <stop offset="0" stopColor="#FFCF74" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFCF74" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* the carved golden front */}
      <rect width="520" height="640" fill="#C49A45" />
      {[34, 470].map((x) => (
        <g key={x}>
          <rect x={x - 24} y="120" width="64" height="150" fill="none" stroke={GOLD_SHADE} strokeWidth="3" />
          <rect x={x - 16} y="128" width="48" height="134" fill="none" stroke={GOLD_LIGHT} strokeWidth="1.4" opacity="0.6" />
          <circle cx={x + 8} cy="195" r="13" fill={GOLD_LIGHT} opacity="0.8" />
          {[0, 45, 90, 135].map((r) => <ellipse key={r} cx={x + 8} cy="195" rx="4" ry="12" transform={`rotate(${r} ${x + 8} 195)`} fill={GOLD_SHADE} opacity="0.7" />)}
          <rect x={x - 24} y="290" width="64" height="196" fill="none" stroke={GOLD_SHADE} strokeWidth="3" />
          <rect x={x - 16} y="298" width="48" height="180" fill="none" stroke={GOLD_LIGHT} strokeWidth="1.4" opacity="0.6" />
        </g>
      ))}

      {/* the silver roof edge, the eave, and its fringe of golden pendants */}
      <rect x="0" y="0" width="520" height="40" fill="#E3E4E0" />
      <rect x="0" y="34" width="520" height="6" fill="#C4C8C7" />
      <rect x="0" y="40" width="520" height="22" fill={GOLD_SHADE} />
      <path d="M0 50 H520" stroke={GOLD_LIGHT} strokeWidth="2" opacity="0.7" />
      {Array.from({ length: 33 }, (_, i) => {
        const x = 8 + i * 16;
        return (
          <g key={i}>
            <path d={`M${x} 62 L${x} 70`} stroke={GOLD_SHADE} strokeWidth="1.4" />
            <path d={`M${x} 70 Q${x - 6} 80 ${x} 92 Q${x + 6} 80 ${x} 70 Z`} fill={GOLD} />
            <path d={`M${x} 72 Q${x - 2.6} 80 ${x} 88`} fill="none" stroke={GOLD_LIGHT} strokeWidth="1.2" />
          </g>
        );
      })}

      {/* the arch: red, green and gold, and the dark inside */}
      <path d="M126 600 V268 A134 134 0 0 1 394 268 V600 Z" fill="#B8323A" />
      {Array.from({ length: 15 }, (_, i) => {
        const a = Math.PI + (i / 14) * Math.PI;
        return <circle key={i} cx={(260 + Math.cos(a) * 127).toFixed(1)} cy={(268 + Math.sin(a) * 127).toFixed(1)} r="2.6" fill="#F4E9D8" />;
      })}
      {[300, 340, 380, 420, 460, 500, 540, 580].map((y) => (
        <g key={y}>
          <circle cx="133" cy={y} r="2.6" fill="#F4E9D8" />
          <circle cx="387" cy={y} r="2.6" fill="#F4E9D8" />
        </g>
      ))}
      <path d="M140 600 V268 A120 120 0 0 1 380 268 V600 Z" fill="#3F8A4C" />
      <path d="M152 600 V268 A108 108 0 0 1 368 268 V600 Z" fill={GOLD} />
      <path d="M156 600 V268 A104 104 0 0 1 364 268 V600 Z" fill="none" stroke={GOLD_LIGHT} strokeWidth="2" />
      <path d="M164 600 V268 A96 96 0 0 1 356 268 V600 Z" fill="url(#tt-dark)" />

      {/* far inside, one lamp, and nothing else to see */}
      <circle cx="262" cy="508" r="26" fill="url(#tt-lamp)" />
      <path d="M262 512 Q259 506 262 498 Q265 506 262 512 Z" fill="#FFD98A" />

      {/* the two bells */}
      {[226, 294].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 172 V${232 + i * 8}`} stroke={GOLD_SHADE} strokeWidth="1.6" strokeDasharray="3 2" />
          <g transform={`translate(${x} ${232 + i * 8})`}>
            <path d="M0 0 Q-11 1.6 -12 18 L-14.6 26 H14.6 L12 18 Q11 1.6 0 0 Z" fill="#C9962E" />
            <path d="M-6 4 Q-9 10 -9 20" fill="none" stroke="#EAC56A" strokeWidth="2" strokeLinecap="round" />
            <path d="M-15.6 26.6 H15.6" stroke="#9C7022" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="0" cy="31" r="3" fill="#9C7022" />
          </g>
        </g>
      ))}

      {/* the threshold, the courtyard stones, and the lions */}
      <rect x="116" y="596" width="288" height="14" fill="#8E877A" />
      <rect x="0" y="610" width="520" height="30" fill="#B3AB9C" />
      {[40, 130, 220, 310, 400, 490].map((x) => <path key={x} d={`M${x} 610 v30`} stroke="#978F80" strokeWidth="1.2" />)}
      {[[66, false], [454, true]].map(([x, flip]) => (
        <g key={String(x)}>
          <rect x={(x as number) - 40} y="552" width="80" height="58" fill="#F1EFE8" />
          <rect x={(x as number) - 40} y="552" width="80" height="8" fill="#D6D3CB" />
          <Lion x={(x as number) - 4 * (flip ? -1 : 1)} y={552} s={1.12} flip={flip as boolean} />
        </g>
      ))}
    </svg>
  );
}

/** Pokhu Veer's story, picture by picture */
export const POKHU_VEER_TALE_ART: Record<string, ComponentType<ArtProps>> = {
  ridge: RidgeArt,
  sorrow: SorrowArt,
  seeds: SeedsArt,
  binding: BindingArt,
  promise: PromiseArt,
  temple: TempleArt,
};
