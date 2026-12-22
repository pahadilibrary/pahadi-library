import { fillDown, peakDetail, ridge, seeded, trees, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Khaltuya aaj ho.
 * Dawn at Hairyali Taal. Two warriors face each other across the meadow,
 * gold-hilted swords raised, shields up. Between them she stands with her arms
 * out, holding them apart. Behind, the war horses wait by the lake and a horn
 * player on the ridge sounds the call to battle.
 */

const FAR: Pt[] = [[0, 246], [80, 222], [160, 240], [250, 214], [330, 236], [410, 184], [470, 214], [530, 160], [580, 198], [600, 188]];
const FAR_PEAKS = [3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.4));
const MID = ridge([[0, 290], [90, 270], [190, 288], [300, 266], [410, 284], [500, 262], [600, 280]], 12, 4, 307);
const NEAR_LEFT = ridge([[0, 312], [60, 292], [130, 288], [200, 302], [280, 314]], 10, 2.5, 311);

const rng = seeded(313);
const FLOWERS = Array.from({ length: 60 }, () => ({
  x: rng() * 600,
  y: 400 + rng() * 196,
  c: ['#E9C44A', '#B08ACB', '#F2EEE4', '#E9C44A'][Math.floor(rng() * 4)],
}));
const TUFTS = Array.from({ length: 22 }, () => ({ x: 10 + rng() * 580, y: 420 + rng() * 176 }));

/* the left warrior (Maalu): wheatish, white chola, saffron sash and turban */
const A = { skin: '#D3A47C', coat: '#EEE8DB', sash: '#D9822B', turban: '#D9822B', legs: '#E6DFCF', shield: '#5C4330' };
/* the challenger: brown, indigo chola, mustard sash and turban */
const B = { skin: '#94633F', coat: '#34466B', sash: '#C9A23A', turban: '#C9A23A', legs: '#D8D0BE', shield: '#4A3A2E' };
/* her: fair, black wool ghaghra with a white border, sky-blue blouse, cream shawl */
const HER_SKIN = '#EFD6C0';

function Warrior({ x, y, s, flip, axe, c }: { x: number; y: number; s: number; flip?: boolean; axe?: boolean; c: typeof A }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* legs in a wide stance */}
      <path d="M-5 -56 L-17 0" stroke={c.legs} strokeWidth="8" strokeLinecap="round" />
      <path d="M5 -56 L15 0" stroke={c.legs} strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="-19" cy="1" rx="6.5" ry="2.4" fill="#3A2B22" />
      <ellipse cx="18" cy="1" rx="6.5" ry="2.4" fill="#3A2B22" />
      {/* chola */}
      <path d="M-12 -106 Q0 -112 12 -106 L19 -34 Q0 -28 -19 -34 Z" fill={c.coat} />
      <path d="M2 -106 L4 -32" stroke="#00000022" strokeWidth="1.2" />
      {/* sash with a hanging end */}
      <path d="M-13.5 -76 L14.5 -76 L15 -67 L-14 -67 Z" fill={c.sash} />
      <path d="M-11 -67 L-15 -44 L-8 -45 L-5 -67 Z" fill={c.sash} />
      {axe ? (
        /* the danguri, tucked into the sash */
        <g transform="rotate(-18 -4 -72)">
          <path d="M-4 -86 L-4 -52" stroke="#6B4A2E" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M-4 -86 Q-14 -88 -15 -80 Q-10 -80 -4 -78 Z" fill="#B9C0C4" />
          <path d="M-15 -80.5 Q-14.5 -86.5 -10 -87.2" fill="none" stroke="#E6EAEC" strokeWidth="1" />
        </g>
      ) : null}
      {/* sword arm raised */}
      <path d="M-3 -103 Q-13 -124 -7 -141" fill="none" stroke={c.coat} strokeWidth="7" strokeLinecap="round" />
      {/* neck and head */}
      <rect x="-2" y="-116" width="8" height="9" fill={c.skin} />
      <circle cx="3" cy="-123" r="10.5" fill={c.skin} />
      {/* beard and big moustache */}
      <path d="M-3 -121 Q-2 -110 5 -109.5 Q11.5 -110 13.4 -117.5 Q10 -115.5 7 -116.2 Q2 -116.5 -3 -121 Z" fill="#231D1A" />
      <path d="M7 -118.6 q3.2 -1.6 6.2 -0.4 q2.6 0.6 3.6 -2.8" fill="none" stroke="#231D1A" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="9" cy="-125.5" r="1" fill="#231D1A" />
      {/* turban */}
      <path d="M-8.5 -125 Q-10 -139 3 -140 Q15 -139 14 -127 Q4 -131 -8.5 -125 Z" fill={c.turban} />
      <path d="M-7 -131 Q3 -136 13 -131 M-6 -135 Q3 -139 11 -136" fill="none" stroke="#00000030" strokeWidth="1.1" />
      <path d="M-8 -128 Q-15 -120 -13 -108" fill="none" stroke={c.turban} strokeWidth="3.5" strokeLinecap="round" />
      {/* the gold-winged sword */}
      <path d="M-7 -146 Q6 -172 32 -176" fill="none" stroke="#DCE2E6" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M-7 -146 Q6 -172 32 -176" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      <path d="M-13 -146 Q-7 -152 -1 -148 M-13 -146 l-3 -3 M-1 -148 l3 -3" fill="none" stroke="#D6A93C" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M-7 -145 L-6 -137" stroke="#D6A93C" strokeWidth="3" strokeLinecap="round" />
      <circle cx="-6.5" cy="-142" r="3.8" fill={c.skin} />
      {/* shield arm and round shield */}
      <path d="M6 -102 Q14 -94 16 -88" fill="none" stroke={c.coat} strokeWidth="7" strokeLinecap="round" />
      <circle cx="17" cy="-86" r="14" fill={c.shield} />
      <circle cx="17" cy="-86" r="14" fill="none" stroke="#D6A93C" strokeWidth="1.6" />
      {[[12, -91], [22, -91], [12, -81], [22, -81]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r="1.8" fill="#D6A93C" />)}
    </g>
  );
}

function Horse({ x, y, s, cloth }: { x: number; y: number; s: number; cloth: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-14 -2 L-15 12 M-9 -2 L-9 12 M9 -2 L10 12 M14 -2 L15 12" stroke="#5B3F2E" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="0" cy="-6" rx="18" ry="8" fill="#6E4A35" />
      <path d="M13 -10 L22 -24 L28 -22 L20 -6 Z" fill="#6E4A35" />
      <path d="M22 -24 L32 -20 L30 -16 L24 -18 Z" fill="#6E4A35" />
      <path d="M14 -12 L21 -25" stroke="#2E211A" strokeWidth="2" />
      <path d="M-18 -8 Q-24 -2 -22 6" stroke="#2E211A" strokeWidth="2" fill="none" />
      <path d="M-8 -14 L8 -14 L9 0 L-9 0 Z" fill={cloth} />
      <path d="M-9 0 l1 3 M-4 0 l0 3 M1 0 l0 3 M6 0 l0 3" stroke="#F2EEE4" strokeWidth="1.2" />
    </g>
  );
}

export default function KhaltuyaAajHoCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Khaltuya aaj ho: at dawn by a mountain lake, two warriors face each other with swords raised while a woman stands between them, arms out, holding them apart"
    >
      <defs>
        <linearGradient id="ka-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8F9CB2" />
          <stop offset="0.55" stopColor="#D8B994" />
          <stop offset="1" stopColor="#EED2A0" />
        </linearGradient>
        <radialGradient id="ka-glow">
          <stop offset="0" stopColor="#FBE6B4" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FBE6B4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ka-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3CBA4" />
          <stop offset="1" stopColor="#9DB0B4" />
        </linearGradient>
        <linearGradient id="ka-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F1E2C6" stopOpacity="0" />
          <stop offset="0.5" stopColor="#F1E2C6" stopOpacity="0.65" />
          <stop offset="1" stopColor="#F1E2C6" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#ka-sky)" />
      <circle cx="318" cy="236" r="110" fill="url(#ka-glow)" />
      <circle cx="318" cy="236" r="32" fill="#FBEBC2" />

      {/* the snows */}
      <path d={fillDown(FAR, S)} fill="#A9AFBF" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#9298AB" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FBF3E6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#E3D9CC" />)}
      <rect x="0" y="226" width={S} height="80" fill="url(#ka-mist)" />
      <path d={fillDown(MID, S)} fill="#8C9688" />
      <path d={trees(MID, 0, S, 9, 5, 11, 317)} fill="#8C9688" />

      {/* the ridge on the left, and the horn player calling to battle */}
      <path d={fillDown(NEAR_LEFT, 400)} fill="#94996A" />
      <g transform="translate(96 291)">
        <rect x="-2.6" y="-12" width="5.2" height="12" rx="1" fill="#5A4B5E" />
        <circle cx="0" cy="-14.5" r="2.6" fill="#B98A62" />
        <path d="M2 -14 C10 -16 12 -26 6 -30 C2 -33 4 -40 12 -40" fill="none" stroke="#C9A23A" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 -42 l5 1 l-3 4 Z" fill="#C9A23A" />
      </g>
      <g transform="translate(140 290)">
        <path d="M0 0 L0 -34" stroke="#5B3F2E" strokeWidth="1.4" />
        <path d="M0 -34 L14 -30 L0 -25 Z" fill="#D9822B" />
      </g>

      {/* the bugyal and Hairyali Taal */}
      <path d="M0 318 Q300 300 600 316 L600 600 L0 600 Z" fill="#A9AC6C" />
      <ellipse cx="330" cy="350" rx="170" ry="22" fill="url(#ka-lake)" />
      <ellipse cx="330" cy="350" rx="170" ry="22" fill="none" stroke="#8D9461" strokeWidth="2" />
      <path d="M220 346 L300 346 M360 352 L450 352 M260 358 L330 358" stroke="#F6E7C6" strokeWidth="1.6" opacity="0.7" />
      <ellipse cx="318" cy="352" rx="10" ry="3" fill="#FBEBC2" opacity="0.7" />

      {/* the war horses, decked out, waiting by the lake */}
      <Horse x={500} y={350} s={0.95} cloth="#C9A23A" />
      <Horse x={548} y={356} s={1.05} cloth="#34466B" />

      <rect x="0" y="360" width={S} height="40" fill="url(#ka-mist)" opacity="0.6" />

      {/* the meadow in front */}
      {TUFTS.map((t, i) => (
        <path key={`t${i}`} d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l-4 -10 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -12 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l4 -10`} stroke="#858A52" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      {FLOWERS.map((f, i) => <circle key={`fl${i}`} cx={f.x.toFixed(1)} cy={f.y.toFixed(1)} r="1.8" fill={f.c} />)}
      <ellipse cx="300" cy="590" rx="250" ry="10" fill="#959A5E" opacity="0.5" />

      {/* the two warriors */}
      <Warrior x={132} y={586} s={1.5} c={A} />
      <Warrior x={468} y={586} s={1.5} flip axe c={B} />

      {/* her, between them, arms out */}
      <g transform="translate(300 588) scale(1.45)">
        <path d="M-20 0 L-12 -62 L12 -62 L20 0 Q0 5 -20 0 Z" fill="#2B2A2E" />
        <path d="M-19.4 -5 Q0 0 19.4 -5 L20 0 Q0 5 -20 0 Z" fill="#F2EEE4" />
        <path d="M-18 -9 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3" fill="none" stroke="#F2EEE4" strokeWidth="1" />
        <path d="M-6 0 l-1 3 M6 0 l1 3" stroke={HER_SKIN} strokeWidth="3" strokeLinecap="round" />
        <path d="M-12 -62 L-11 -100 Q0 -106 11 -100 L12 -62 Z" fill="#8DB3CF" />
        <path d="M-11 -98 Q-28 -88 -41 -76" fill="none" stroke="#8DB3CF" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M11 -98 Q28 -88 41 -76" fill="none" stroke="#8DB3CF" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="-43" cy="-75" r="3.6" fill={HER_SKIN} />
        <circle cx="43" cy="-75" r="3.6" fill={HER_SKIN} />
        <path d="M-15 -100 Q0 -109 15 -100 L13 -84 Q0 -78 -13 -84 Z" fill="#EAE2D0" />
        <path d="M-14 -94 Q0 -101 14 -94 M-13.5 -89 Q0 -95 13.5 -89" fill="none" stroke="#A68A6A" strokeWidth="1.1" />
        <rect x="-3.5" y="-112" width="7" height="10" fill={HER_SKIN} />
        <path d="M-10.5 -121 Q-12 -104 -14 -99 L-6 -101 Q-9 -110 -8 -118 Z" fill="#231D1A" />
        <path d="M10.5 -121 Q12 -104 14 -99 L6 -101 Q9 -110 8 -118 Z" fill="#231D1A" />
        <circle cx="0" cy="-120" r="10" fill={HER_SKIN} />
        <path d="M-10.5 -119 Q-11 -133 0 -133 Q11 -133 10.5 -119 Q7 -128 0.6 -128.5 L0 -126 L-0.6 -128.5 Q-7 -128 -10.5 -119 Z" fill="#231D1A" />
        <circle cx="-3.6" cy="-120" r="1" fill="#231D1A" />
        <circle cx="3.6" cy="-120" r="1" fill="#231D1A" />
        <path d="M-6 -123.5 q2 -1.4 4 -0.6 M2 -124.1 q2 -0.8 4 0.6" fill="none" stroke="#231D1A" strokeWidth="0.8" strokeLinecap="round" />
        <circle cx="-10" cy="-116" r="1.3" fill="#C8CCD2" />
        <circle cx="10" cy="-116" r="1.3" fill="#C8CCD2" />
        <circle cx="0" cy="-131" r="1.6" fill="#C8CCD2" />
      </g>

      <CoverTitle lines={['Khaltuya', 'aaj ho']} overline="JAUNPURI GARHWALI" overlineColor="#3E3848" />
    </svg>
  );
}
