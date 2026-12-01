import { fillDown, peakDetail, polygon, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';

/**
 * Cover — Jidyeri Ghasyari.
 * A ghasyari sits on a golden autumn slope beside a great pile of cut grass,
 * her sickle at her feet, looking out across the valley to the snows.
 */

const S = 600;

/* ---------- the view ---------- */
const FAR: Pt[] = [
  [0, 252], [60, 216], [110, 238], [175, 194], [235, 234], [300, 208], [350, 228],
  [420, 168], [480, 226], [530, 204], [600, 234],
];
const FAR_PEAKS = [1, 3, 5, 7, 9].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], i === 3 || i === 7 ? 0.46 : 0.34));

const MID1 = ridge([[0, 274], [90, 258], [170, 272], [260, 250], [350, 268], [440, 252], [520, 270], [600, 260]], 14, 4, 7);
const MID2 = ridge([[0, 302], [100, 290], [200, 304], [300, 286], [400, 300], [500, 288], [600, 298]], 10, 3, 9);

/* terraced hill across the valley, with a village */
const HILL = ridge([[300, 424], [340, 354], [400, 320], [460, 302], [520, 306], [600, 320]], 12, 2.5, 13);
const HILL_PATH = polygon([...HILL, [600, 432], [300, 432]]);
const TERRACES = [0, 1, 2, 3, 4, 5, 6].map((k) => {
  const pts: Pt[] = [];
  for (let x = 352 + k * 7; x <= 600; x += 10) {
    const y = yAt(HILL, x) + 12 + k * 14;
    if (y < 428) pts.push([x, y]);
  }
  return pts.length > 1 ? `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}` : '';
});
const VILLAGE = [452, 474, 497, 518].map((x, i) => ({ x, y: yAt(HILL, x) + 9 + (i % 2) * 3 }));

/* ---------- the slope she sits on ---------- */
const EDGE = ridge([[0, 378], [90, 380], [180, 392], [260, 410], [330, 432], [400, 458], [470, 486], [540, 512], [600, 536]], 10, 2, 21);
const SLOPE_PATH = fillDown(EDGE, S);
const RIM = `M${EDGE.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`;

/* golden grass tufts and small flowers across the slope */
const tuftRng = seeded(31);
const TUFTS = Array.from({ length: 46 }, () => {
  const x = tuftRng() * S;
  const y = yAt(EDGE, x) + 16 + tuftRng() * (S - yAt(EDGE, x) - 20);
  let d = '';
  for (let b = 0; b < 5; b++) {
    const lean = (b - 2) * 3 + (tuftRng() - 0.5) * 3;
    const h = 7 + tuftRng() * 9;
    d += `M${(x + (b - 2) * 1.6).toFixed(1)} ${y.toFixed(1)} q${(lean * 0.3).toFixed(1)} ${(-h * 0.6).toFixed(1)} ${lean.toFixed(1)} ${(-h).toFixed(1)} `;
  }
  return d;
}).join('');
const FLOWERS = Array.from({ length: 30 }, () => {
  const x = tuftRng() * S;
  const y = yAt(EDGE, x) + 14 + tuftRng() * (S - yAt(EDGE, x) - 18);
  return { x, y, r: 1.4 + tuftRng() * 1.4, c: tuftRng() < 0.5 ? '#F4EBCF' : '#E7C45C' };
});

/* ---------- the great pile of cut grass ---------- */
const PILE_CX = 165;
const PILE_BASE = 432;
const PILE_W = 96;
const PILE_H = 150;
const pileTop = (x: number) => {
  const t = (x - PILE_CX) / PILE_W;
  return PILE_BASE - PILE_H * Math.sqrt(Math.max(0, 1 - t * t));
};
const PILE_DOME = `M${PILE_CX - PILE_W} ${PILE_BASE} C${PILE_CX - PILE_W - 4} ${PILE_BASE - 100} ${PILE_CX - 44} ${PILE_BASE - PILE_H} ${PILE_CX} ${PILE_BASE - PILE_H} C${PILE_CX + 46} ${PILE_BASE - PILE_H} ${PILE_CX + PILE_W + 4} ${PILE_BASE - 100} ${PILE_CX + PILE_W} ${PILE_BASE} Z`;
const GRASS_COLORS = ['#D3BE72', '#BFA651', '#A38E42', '#8C7A35', '#ADA45A', '#868C47'];
const bladeRng = seeded(57);
const BLADES = GRASS_COLORS.map(() => '');
for (let i = 0; i < 220; i++) {
  const x = PILE_CX - PILE_W * 0.96 + bladeRng() * PILE_W * 1.92;
  const top = pileTop(x);
  const outer = i < 150; // outer blades poke past the outline; inner ones texture the body
  const y0 = outer ? top + 14 + bladeRng() * 50 : top + 40 + bladeRng() * (PILE_BASE - top - 40);
  const y1 = outer ? top - 4 - bladeRng() * 16 : y0 - 18 - bladeRng() * 22;
  const drift = (x - PILE_CX) * 0.16 + (bladeRng() - 0.5) * 16;
  const ci = Math.floor(bladeRng() * GRASS_COLORS.length);
  BLADES[ci] += `M${x.toFixed(1)} ${y0.toFixed(1)} Q${(x + drift * 0.3).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)} ${(x + drift).toFixed(1)} ${y1.toFixed(1)} `;
}

const SKY_BIRDS = 'M452 118 q5 -5 10 0 q5 -5 10 0 M478 134 q4 -4 8 0 q4 -4 8 0';

export default function JidyeriGhasyariCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Jidyeri Ghasyari: a woman sits on a golden slope beside a great pile of cut grass, looking out over the valley to the snow peaks"
    >
      <defs>
        <linearGradient id="jg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CBD9E3" />
          <stop offset="0.45" stopColor="#EFE5D3" />
          <stop offset="1" stopColor="#F4D7AE" />
        </linearGradient>
        <radialGradient id="jg-glow">
          <stop offset="0" stopColor="#FCEBC6" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FCEBC6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jg-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3E6D2" stopOpacity="0" />
          <stop offset="0.5" stopColor="#F3E6D2" stopOpacity="0.8" />
          <stop offset="1" stopColor="#F3E6D2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="jg-slope" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C4AF63" />
          <stop offset="1" stopColor="#6E6A36" />
        </linearGradient>
      </defs>

      {/* sky and late-afternoon sun */}
      <rect width={S} height={S} fill="url(#jg-sky)" />
      <circle cx="505" cy="236" r="96" fill="url(#jg-glow)" />
      <circle cx="505" cy="236" r="30" fill="#FCEAC2" />
      <path d={SKY_BIRDS} fill="none" stroke="#5A5560" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />

      {/* the snows */}
      <path d={fillDown(FAR, S)} fill="#C9C3CE" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#AEA5B8" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FFF8EE" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#E5DADB" />)}
      <rect x="0" y="206" width={S} height="96" fill="url(#jg-mist)" />

      {/* middle ranges */}
      <path d={fillDown(MID1, S)} fill="#A3A5B4" />
      <path d={fillDown(MID2, S)} fill="#7E8E93" />
      <path d={trees(MID2, 0, S, 7, 5, 10, 3)} fill="#7E8E93" />
      <rect x="0" y="282" width={S} height="70" fill="url(#jg-mist)" />

      {/* terraced hill and village across the valley */}
      <path d={HILL_PATH} fill="#8E9C7D" />
      {TERRACES.map((d, i) => (d ? <path key={`t${i}`} d={d} fill="none" stroke="#A9B697" strokeWidth="1.6" /> : null))}
      {VILLAGE.map((h, i) => (
        <g key={`v${i}`}>
          <rect x={h.x - 6} y={h.y} width="12" height="8" fill="#F1ECE2" />
          <path d={`M${h.x - 8} ${h.y + 0.5} L${h.x} ${h.y - 5} L${h.x + 8} ${h.y + 0.5} Z`} fill="#5B6970" />
        </g>
      ))}

      {/* valley floor, the river far below */}
      <rect x="0" y="420" width={S} height={S - 420} fill="#97A38B" />
      <path d="M600 448 C560 452 540 470 500 474 C470 477 452 492 430 500" fill="none" stroke="#F2E6CC" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <rect x="0" y="384" width={S} height="80" fill="url(#jg-mist)" />

      {/* the slope */}
      <path d={SLOPE_PATH} fill="url(#jg-slope)" />
      <path d={RIM} fill="none" stroke="#DCC985" strokeWidth="2.5" />
      <path d={TUFTS} fill="none" stroke="#D9C57C" strokeWidth="1.3" strokeLinecap="round" opacity="0.75" />
      {FLOWERS.map((f, i) => <circle key={`fl${i}`} cx={f.x.toFixed(1)} cy={f.y.toFixed(1)} r={f.r.toFixed(2)} fill={f.c} />)}

      {/* the great pile of cut grass, tied with rope */}
      <path d={PILE_DOME} fill="#A8924A" />
      {BLADES.map((d, i) => (
        <path key={`b${i}`} d={d} fill="none" stroke={GRASS_COLORS[i]} strokeWidth={i < 2 ? 2.2 : 1.8} strokeLinecap="round" />
      ))}
      <path d={`M${PILE_CX - 90} 392 Q${PILE_CX} 364 ${PILE_CX + 90} 392`} fill="none" stroke="#6B4A2E" strokeWidth="4" strokeLinecap="round" />
      <path d={`M${PILE_CX - 94} 418 Q${PILE_CX} 396 ${PILE_CX + 94} 418`} fill="none" stroke="#6B4A2E" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M78 440 q14 -10 30 -4 M96 446 q18 -12 36 -2 M240 446 q10 -9 24 -6" fill="none" stroke="#BFA651" strokeWidth="2" strokeLinecap="round" />

      {/* her sickle, laid down */}
      <g transform="translate(226 470) rotate(-18)">
        <path d="M0 0 C18 -24 48 -22 54 2 C42 -10 20 -10 6 4 Z" fill="#A7AEB2" />
        <rect x="-24" y="-3" width="26" height="7" rx="3" fill="#6B4A2E" />
      </g>

      {/* the ghasyari, sitting, looking out */}
      <g transform="translate(300 436) scale(1.45)">
        <path d="M-26 -7 L-21 -38 L18 -40 Q40 -52 58 -47 Q68 -43 72 -29 L88 28 Q30 12 -26 -7 Z" fill="#5E3070" />
        <path d="M66 -10 L88 28 Q74 24 62 20 Z" fill="#4C255C" />
        <path d="M80 24 Q90 22 96 30 L84 31 Z" fill="#7A4E35" />
        <path d="M-21 -38 L-15 -88 Q1 -98 19 -91 L22 -40 Z" fill="#5E3070" />
        <path d="M-15 -88 Q1 -98 12 -95 L-2 -40 L-21 -38 Z" fill="#8E3B78" />
        <path d="M-22 -44 L23 -46 L23 -37 L-21 -35 Z" fill="#C79A3A" />
        <path d="M8 -86 Q20 -62 50 -52" fill="none" stroke="#6B3780" strokeWidth="11" strokeLinecap="round" />
        <circle cx="55" cy="-50" r="5.5" fill="#7A4E35" />
        <rect x="-1" y="-102" width="9" height="10" fill="#7A4E35" />
        <circle cx="4" cy="-112" r="13.5" fill="#7A4E35" />
        <path d="M-12 -110 Q-11 -130 5 -128 Q19 -127 20 -114 Q12 -116 6 -108 L2 -100 Q-6 -96 -8 -88 Q-20 -94 -12 -110 Z" fill="#8E2A2F" />
        <circle cx="-2" cy="-120" r="1.2" fill="#F1D9C8" />
        <circle cx="7" cy="-123" r="1.2" fill="#F1D9C8" />
        <circle cx="-7" cy="-110" r="1.2" fill="#F1D9C8" />
        <circle cx="-9" cy="-98" r="1.2" fill="#F1D9C8" />
        <circle cx="19.5" cy="-103.5" r="3.4" fill="none" stroke="#D8B25A" strokeWidth="1.4" />
      </g>

      {/* title */}
      <text x="40" y="44" fill="#5A4F5E" fontSize="13" fontWeight="600" letterSpacing="3" style={{ fontFamily: 'var(--font-ui)' }}>
        GARHWALI
      </text>
      <text x="36" y="104" fill="#2A2632" fontSize="70" style={{ fontFamily: 'var(--font-display)' }}>
        Jidyeri
      </text>
      <text x="36" y="166" fill="#2A2632" fontSize="70" style={{ fontFamily: 'var(--font-display)' }}>
        Ghasyari
      </text>
    </svg>
  );
}
