import { fillDown, peakDetail, ridge, seeded, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Mama rauniya.
 * Dusk on a high bugyal above Gangaad, the snows still pink with the last
 * light and the first stars out. The flock is settling for the night. Mama
 * Rauniya sits on a rock by the fire spinning wool on his takula, the spindle
 * turning by his knee. The young shepherd leans on his staff at the edge of
 * the meadow, looking far down the valley at the lit windows of the village:
 * home, where Bagwal is near. Brahma kamal blooms in the foreground.
 */

const FAR: Pt[] = [[0, 236], [70, 214], [140, 232], [220, 200], [290, 226], [360, 190], [420, 212], [480, 130], [530, 170], [570, 150], [600, 178]];
const FAR_PEAKS = [1, 3, 5, 7, 9].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.42));
const MIDFAR = ridge([[0, 272], [140, 258], [260, 270], [380, 254], [500, 264], [600, 252]], 12, 4, 401);

/* the valley falling away to the right, and the village far down in it */
const VALLEY_FAR = ridge([[0, 300], [150, 294], [290, 292], [400, 298], [500, 314], [600, 302]], 12, 3, 403);
const VALLEY_NEAR = ridge([[320, 352], [390, 346], [470, 352], [540, 362], [600, 356]], 10, 2, 405);

/* the bugyal: high and gentle on the left, dropping off to the valley on the right */
const BUGYAL = ridge([[0, 318], [120, 312], [240, 322], [320, 332], [380, 352], [440, 388], [520, 430], [600, 452]], 12, 3, 407);
const FORE = ridge([[0, 478], [180, 472], [360, 480], [600, 488]], 12, 2, 409);

const rng = seeded(411);
const STARS = Array.from({ length: 58 }, () => {
  const y = 6 + rng() * 176;
  return { x: rng() * S, y, r: 0.5 + rng() * 1.1, o: (0.3 + rng() * 0.6) * (1 - y / 230) };
});
const TUFTS = Array.from({ length: 34 }, () => {
  const x = 6 + rng() * 588;
  return { x, y: yAt(BUGYAL, x) + 10 + rng() * 150 };
}).filter((t) => t.y < yAt(FORE, t.x) - 4);
const NEAR_TUFTS = Array.from({ length: 16 }, () => {
  const x = 6 + rng() * 588;
  return { x, y: yAt(FORE, x) + 16 + rng() * 96 };
});
const PINES = Array.from({ length: 16 }, (_, i) => {
  const x = 398 + i * 13 + rng() * 6;
  return { x, y: yAt(VALLEY_NEAR, x) + 4 + rng() * 6, h: 7 + rng() * 6 };
});

/* the village, its windows lit */
const HOUSES: [number, number, number][] = [[488, 374, 0.85], [508, 382, 0.9], [528, 372, 0.8], [550, 386, 0.9], [572, 376, 0.8], [592, 384, 0.75]];

type Beast = { x: number; y: number; s: number; flip?: boolean; lying?: boolean; face?: string; coat?: string; patch?: boolean };

/* the flock, far to near */
const SHEEP: Beast[] = [
  { x: 150, y: 348, s: 0.68, flip: true },
  { x: 236, y: 360, s: 0.72 },
  { x: 302, y: 368, s: 0.74, lying: true, face: '#7A5A44' },
  { x: 36, y: 412, s: 0.95, flip: true },
  { x: 264, y: 420, s: 0.95, face: '#7A5A44' },
  { x: 314, y: 440, s: 1, lying: true, flip: true },
  { x: 522, y: 456, s: 1.05 },
  { x: 44, y: 486, s: 1.15, lying: true, face: '#7A5A44' },
  { x: 336, y: 490, s: 1.18, flip: true },
];
const GOATS: Beast[] = [
  { x: 196, y: 354, s: 0.7 },
  { x: 340, y: 376, s: 0.74, flip: true, coat: '#6B4A36' },
  { x: 86, y: 432, s: 1, coat: '#6B4A36' },
  { x: 366, y: 420, s: 0.95, flip: true },
  { x: 570, y: 448, s: 1, flip: true, coat: '#3A3433', patch: true },
];

function Sheep({ x, y, s, flip, lying, face = '#3B3331' }: Beast) {
  const by = lying ? -7 : -13;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {lying ? (
        <rect x="5" y="-2.4" width="5" height="2" rx="1" fill="#3B3331" />
      ) : (
        <g fill="#3B3331">
          <rect x="-10" y="-8" width="2.2" height="8" />
          <rect x="-5" y="-8" width="2.2" height="8" />
          <rect x="5.5" y="-8" width="2.2" height="8" />
          <rect x="10" y="-8" width="2.2" height="8" />
        </g>
      )}
      <g fill="#E9E2D3">
        <ellipse cx="0" cy={by} rx="14" ry="7.6" />
        <circle cx="-10.5" cy={by - 2} r="5" />
        <circle cx="-4.5" cy={by - 4.6} r="5.4" />
        <circle cx="2" cy={by - 5} r="5.4" />
        <circle cx="8" cy={by - 3.6} r="5" />
        <circle cx="12" cy={by - 0.4} r="4.4" />
      </g>
      <ellipse cx="0" cy={by + 4.2} rx="12" ry="2.8" fill="#CFC5B3" />
      <ellipse cx="16.4" cy={by - 3} rx="4" ry="5.2" transform={`rotate(32 16.4 ${by - 3})`} fill={face} />
      <ellipse cx="13.6" cy={by - 6.4} rx="2.8" ry="1.3" transform={`rotate(-24 13.6 ${by - 6.4})`} fill={face} />
    </g>
  );
}

function Goat({ x, y, s, flip, coat = '#2E2A29', patch }: Beast) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g fill={coat}>
        <rect x="-10.5" y="-12" width="2" height="12" />
        <rect x="-6.5" y="-12" width="2" height="12" />
        <rect x="6" y="-12" width="2" height="12" />
        <rect x="9.6" y="-12" width="2" height="12" />
        <path d="M-13 -22 Q-14.5 -13 -10.5 -11 L10.5 -11 Q14 -13 13 -21 Q0 -26 -13 -22 Z" />
        <path d="M-12.6 -21 L-15.6 -28 L-11 -23 Z" />
        <path d="M9 -21 L12.6 -29 Q14.6 -32 18 -31 L22.6 -25.6 Q23.6 -22.6 20.4 -22.6 L15.4 -24.6 L13.4 -17 Z" />
        <path d="M13 -28.6 L8.6 -27 L12 -26.2 Z" />
        <path d="M20 -22.6 L19.4 -18.6 L21 -22.4 Z" />
      </g>
      {patch ? <path d="M-6 -23 Q2 -24.6 6 -21 Q5 -14 -2 -13 Q-8 -15 -6 -23 Z" fill="#E6DFD2" /> : null}
      <path d="M14.4 -30.6 Q11 -37 6.6 -36.4" fill="none" stroke="#8E7E68" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

/* brahma kamal: a leafy stem and a cup of pale papery bracts, the purple florets inside */
function petal(bx: number, by: number, tx: number, ty: number, w: number) {
  const mx = (bx + tx) / 2;
  const my = (by + ty) / 2;
  return `M${bx} ${by} Q${mx - w} ${my} ${tx} ${ty} Q${mx + w} ${my} ${bx} ${by} Z`;
}
function BrahmaKamal({ x, y, s, lean = 0 }: { x: number; y: number; s: number; lean?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s})`}>
      <path d="M0 0 Q-1 -24 0 -48" fill="none" stroke="#5F7144" strokeWidth="2.6" strokeLinecap="round" />
      <path d={petal(0, -10, -20, -26, 5)} fill="#62774A" />
      <path d={petal(0, -18, 18, -34, 5)} fill="#6E8452" />
      <path d={petal(0, -28, -15, -44, 4)} fill="#6E8452" />
      <path d={petal(0, -34, 13, -47, 3.5)} fill="#62774A" />
      <path d="M-6 -17 L-11 -21 M6 -25 L11 -29" stroke="#4F6038" strokeWidth="0.9" />
      {/* the head: a rounded cup of pale bracts, curving in at the top */}
      <path d={petal(0, -45, -17, -56, 4)} fill="#93A766" />
      <path d={petal(0, -45, 17, -56, 4)} fill="#93A766" />
      <path d="M-12 -49 Q-18 -65 -8.6 -77 Q0 -82 8.6 -77 Q18 -65 12 -49 Q0 -44 -12 -49 Z" fill="#CDD49A" />
      <ellipse cx="0" cy="-77.4" rx="4" ry="1.6" fill="#5E3F6A" />
      <path d={petal(0, -46, -10, -75, 7)} fill="#E3E8BE" stroke="#B5BF84" strokeWidth="0.7" />
      <path d={petal(0, -46, 10, -75, 7)} fill="#E3E8BE" stroke="#B5BF84" strokeWidth="0.7" />
      <path d={petal(0, -46, 0, -78.6, 6.4)} fill="#EEF1D6" stroke="#B5BF84" strokeWidth="0.7" />
    </g>
  );
}

/* Mama Rauniya: brown, grey-bearded, a charcoal wool cap, an undyed wool coat and a checked pankhi */
const MAMA_SKIN = '#9A6646';
/* the young shepherd: wheatish, a cream wool chola with a maroon sash, a rust pankhi, a grey cap */
const HIS_SKIN = '#D9AC86';

export default function MamaRauniyaCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Mama rauniya: at dusk on a high mountain meadow, an old shepherd spins wool by the fire while a young shepherd leans on his staff and looks down at the lit village far below, the flock of sheep and goats settling around them and brahma kamal blooming in front"
    >
      <defs>
        <linearGradient id="mr-sky" x1="0" y1="0" x2="0" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1C2142" />
          <stop offset="0.36" stopColor="#3D3E68" />
          <stop offset="0.64" stopColor="#7A6488" />
          <stop offset="0.84" stopColor="#C98A8C" />
          <stop offset="1" stopColor="#EDB48C" />
        </linearGradient>
        <radialGradient id="mr-afterglow">
          <stop offset="0" stopColor="#F6C79A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#F6C79A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mr-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D9A9A6" stopOpacity="0" />
          <stop offset="0.5" stopColor="#D9A9A6" stopOpacity="0.4" />
          <stop offset="1" stopColor="#D9A9A6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mr-bugyal" x1="0" y1="310" x2="0" y2="490" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A29C74" />
          <stop offset="1" stopColor="#868660" />
        </linearGradient>
        <linearGradient id="mr-fore" x1="0" y1="470" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#737552" />
          <stop offset="1" stopColor="#5E6146" />
        </linearGradient>
        <radialGradient id="mr-fire">
          <stop offset="0" stopColor="#FFB25E" stopOpacity="0.62" />
          <stop offset="0.45" stopColor="#F59A4A" stopOpacity="0.24" />
          <stop offset="1" stopColor="#F59A4A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={S} height={S} fill="url(#mr-sky)" />
      <circle cx="90" cy="262" r="220" fill="url(#mr-afterglow)" />
      {STARS.map((st, i) => (
        <circle key={`st${i}`} cx={st.x.toFixed(1)} cy={st.y.toFixed(1)} r={st.r.toFixed(2)} fill="#F6EEDD" opacity={st.o.toFixed(2)} />
      ))}
      <circle cx="560" cy="54" r="2" fill="#FBF3E2" />

      {/* the snows, pink with the last light */}
      <path d={fillDown(FAR, S)} fill="#8A84A4" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#6F6A8E" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#F7D7CE" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#D9B0BC" />)}
      <rect x="0" y="222" width={S} height="70" fill="url(#mr-mist)" />
      <path d={fillDown(MIDFAR, S)} fill="#77789A" />

      {/* down the valley: the far ridge, then the near one with the village */}
      <path d={fillDown(VALLEY_FAR, S)} fill="#666C8C" />
      <path d={fillDown(VALLEY_NEAR, S)} fill="#4F5674" />
      {PINES.map((t, i) => (
        <path key={`pn${i}`} d={`M${t.x.toFixed(1)} ${(t.y - t.h).toFixed(1)} L${(t.x + t.h * 0.32).toFixed(1)} ${t.y.toFixed(1)} L${(t.x - t.h * 0.32).toFixed(1)} ${t.y.toFixed(1)} Z`} fill="#3C4360" />
      ))}
      {[392, 404].map((y, i) => (
        <path key={`tr${i}`} d={`M470 ${y} Q530 ${y + 8} 600 ${y + 2}`} fill="none" stroke="#5C6482" strokeWidth="1.4" />
      ))}
      {HOUSES.map(([x, y, sc], i) => (
        <g key={`h${i}`} transform={`translate(${x} ${y}) scale(${sc})`}>
          <circle cx="0" cy="5" r="8" fill="#F4C46A" opacity="0.36" />
          <rect x="-7" y="0" width="14" height="9" fill="#7E7C88" />
          <path d="M-9.5 0.5 L0 -6 L9.5 0.5 Z" fill="#3A4054" />
          <rect x="-2" y="3" width="4" height="4" fill="#F6CE7A" />
        </g>
      ))}

      {/* the bugyal */}
      <path d={fillDown(BUGYAL, S)} fill="url(#mr-bugyal)" />
      <path d={`M0 ${yAt(BUGYAL, 0) + 3} ${BUGYAL.map(([x, y]) => `L${x} ${(y + 3).toFixed(1)}`).join(' ')}`} fill="none" stroke="#B9AE82" strokeWidth="2" opacity="0.7" />
      {TUFTS.map((t, i) => (
        <path key={`t${i}`} d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l-3 -7 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -8.5 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l3 -7`} stroke="#7C7A54" strokeWidth="1.3" strokeLinecap="round" />
      ))}
      {/* the shepherds' stone chhani */}
      <g transform="translate(92 340)">
        <rect x="-18" y="-12" width="36" height="12" fill="#8E8A86" />
        <path d="M-14 -8 h8 M-2 -8 h10 M-16 -4 h6 M-6 -4 h9 M8 -4 h8" stroke="#77736F" strokeWidth="1" />
        <path d="M-22 -11 L0 -22 L22 -11 Z" fill="#4A5160" />
        <rect x="3" y="-9" width="6" height="9" fill="#2C2A2C" />
      </g>
      {[[178, 374, 9], [252, 458, 8], [586, 474, 12]].map(([x, y, r], i) => (
        <g key={`rk${i}`}>
          <path d={`M${x - r} ${y + 2} Q${x - r * 0.7} ${y - r * 0.8} ${x} ${y - r * 0.85} Q${x + r * 0.8} ${y - r * 0.6} ${x + r} ${y + 2} Z`} fill="#7E7A72" />
          <path d={`M${x - r * 0.4} ${y - r * 0.55} Q${x} ${y - r * 0.85} ${x + r * 0.5} ${y - r * 0.5}`} fill="none" stroke="#A39E92" strokeWidth="1.6" />
        </g>
      ))}

      {/* the flock, settling */}
      {SHEEP.filter((b) => b.y < 470).map((b, i) => <Sheep key={`sh${i}`} {...b} />)}
      {GOATS.map((b, i) => <Goat key={`gt${i}`} {...b} />)}

      {/* the near ground, where the fire is */}
      <path d={fillDown(FORE, S)} fill="url(#mr-fore)" />
      <path d={`M0 ${yAt(FORE, 0) + 2} ${FORE.map(([x, y]) => `L${x} ${(y + 2).toFixed(1)}`).join(' ')}`} fill="none" stroke="#8A8A62" strokeWidth="2" opacity="0.6" />
      {NEAR_TUFTS.map((t, i) => (
        <path key={`nt${i}`} d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l-4 -9 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -11 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l4 -9`} stroke="#535737" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <circle cx="268" cy="560" r="190" fill="url(#mr-fire)" />
      {SHEEP.filter((b) => b.y >= 470).map((b, i) => <Sheep key={`shn${i}`} {...b} />)}

      {/* the fire */}
      <g transform="translate(268 578)">
        <ellipse cx="0" cy="1" rx="26" ry="5" fill="#F3A14A" opacity="0.45" />
        {[[-21, 3], [-11, 6.5], [3, 7.5], [16, 5.5], [24, 1.5]].map(([x, y], i) => (
          <ellipse key={`fs${i}`} cx={x} cy={y} rx="6" ry="3.4" fill="#6E6863" />
        ))}
        <rect x="-22" y="-6" width="44" height="7" rx="3.5" transform="rotate(-14)" fill="#4A3628" />
        <rect x="-22" y="-6" width="44" height="7" rx="3.5" transform="rotate(16)" fill="#5A4130" />
        <path d="M-16 -2 Q-21 -22 -7 -34 Q-5 -24 0 -48 Q8 -31 6 -23 Q14 -29 13 -39 Q25 -18 16 -2 Z" fill="#D9602A" />
        <path d="M-10 -2 Q-12 -16 -2 -27 Q0 -18 4 -34 Q11 -18 10 -2 Z" fill="#F0953A" />
        <path d="M-5 -2 Q-6 -10 0 -19 Q6 -10 5 -2 Z" fill="#FCD88E" />
      </g>
      {[[262, 512, 1.4], [278, 498, 1.1], [268, 484, 0.9], [284, 470, 0.8]].map(([x, y, r], i) => (
        <circle key={`sp${i}`} cx={x} cy={y} r={r} fill="#FFD58A" opacity={0.9 - i * 0.15} />
      ))}

      {/* brahma kamal, in front */}
      <BrahmaKamal x={26} y={594} s={0.95} lean={-6} />
      <BrahmaKamal x={60} y={584} s={1.12} lean={3} />
      <BrahmaKamal x={98} y={598} s={0.9} lean={8} />

      {/* the sheepdog, black and tan, head toward the fire */}
      <g transform="translate(362 588) scale(-1.18 1.18)">
        <path d="M-30 -14 Q-45 -18 -41 -33 Q-36 -41 -29.6 -33 Q-33 -25 -24 -20 Z" fill="#2A2625" />
        <ellipse cx="-18" cy="-11" rx="13" ry="11" fill="#2A2625" />
        <path d="M-30 0 Q-34 -18 -18 -24 Q0 -29 16 -25 Q24 -20 24 -8 L24 0 Z" fill="#2A2625" />
        <path d="M-15 0 L-3 0 Q-3 -3.4 -7 -4.6 L-15 -3.4 Z" fill="#B47E4C" />
        <path d="M14 -4.4 L42 -4.4 Q45 -2 42 1 L14 1 Z" fill="#2A2625" />
        <path d="M35 -4.4 L43 -4.4 Q45.6 -2 43 1 L35 1 Z" fill="#B47E4C" />
        <path d="M8 -22 Q11 -40 26 -42.6 Q38 -43 40.4 -33 L50 -29.6 Q52.6 -25.6 48 -24.4 L36 -23.4 Q30 -14 26 -4 L14 -4 Z" fill="#2A2625" />
        <path d="M39.4 -32.4 L50 -29.6 Q52.6 -25.6 48 -24.4 L37 -24.4 Q35 -28.4 39.4 -32.4 Z" fill="#B47E4C" />
        <path d="M18 -14 Q23 -22 28 -20.4 Q26.4 -10 22.4 -4.4 Z" fill="#B47E4C" />
        <circle cx="50.6" cy="-28.4" r="1.8" fill="#141110" />
        <circle cx="34.4" cy="-34.4" r="1.2" fill="#E3C08E" />
        <circle cx="33.6" cy="-37.6" r="1.1" fill="#B47E4C" />
        <path d="M27.4 -41.6 Q20 -42.6 19.6 -31 Q24 -33.4 28.6 -35.4 Z" fill="#1C1817" />
      </g>

      {/* Mama Rauniya, on his rock by the fire, spinning wool on the takula */}
      <g transform="translate(152 584) scale(1.6)">
        <path d="M-27 0 Q-31 -28 -9 -36 Q13 -40 21 -26 Q25 -12 22 0 Z" fill="#6A6560" />
        <path d="M-20 -26 Q-10 -33 2 -33" fill="none" stroke="#88837C" strokeWidth="2" strokeLinecap="round" />
        {/* far leg, then near leg */}
        <path d="M-4 -47 L27 -50 L29 -39 L-2 -35 Z" fill="#35312F" />
        <path d="M21 -47 L30.6 -47 L32.6 0 L24 0 Z" fill="#35312F" />
        <ellipse cx="31" cy="0.6" rx="7" ry="2.6" fill="#1F1B19" />
        {/* far arm, drafting the wool */}
        <path d="M0 -93 Q12 -80 32.6 -87.6" fill="none" stroke="#7E7364" strokeWidth="6.2" strokeLinecap="round" />
        <circle cx="34.6" cy="-88.4" r="3.2" fill={MAMA_SKIN} />
        <path d="M0 -44 L31 -46 L33 -35 L2 -32 Z" fill="#403B39" />
        <path d="M25 -44 L35 -44 L37 0 L28 0 Z" fill="#403B39" />
        <path d="M26.4 -12 L36.2 -14 M26.6 -7 L36.4 -9" stroke="#6E6660" strokeWidth="1.6" />
        <ellipse cx="35.4" cy="0.6" rx="7.4" ry="2.7" fill="#25201E" />
        {/* the coat, its skirt over his lap */}
        <path d="M-13 -40 L-10 -98 Q1 -104 12 -98 L14 -62 Q16 -50 24 -46 L24 -37 Q4 -30 -13 -40 Z" fill="#8C8070" />
        <path d="M10 -96 L12 -60" stroke="#76695A" strokeWidth="1.3" />
        <path d="M-12 -62 L15 -62 L15.6 -56 L-12.4 -56 Z" fill="#4E4440" />
        {/* the checked pankhi round his shoulders */}
        <path d="M-12.6 -101 Q0 -109 13.4 -101 L15.6 -86 Q4 -80 -5 -86 L-14.6 -62 L-15.6 -86 Z" fill="#5B4B45" />
        <path d="M-11 -100 L-14 -70 M-5 -104 L-6 -88 M2 -105 L3 -84 M9 -103 L10 -84 M-15 -90 Q0 -98 14.6 -92 M-14.6 -80 L-6 -84" stroke="#76645A" strokeWidth="1" fill="none" />
        {/* head */}
        <rect x="-1" y="-111" width="7" height="10" fill={MAMA_SKIN} />
        <circle cx="3" cy="-117" r="10.4" fill={MAMA_SKIN} />
        <path d="M12.6 -119 q3 2.2 0.4 4.2 Z" fill={MAMA_SKIN} />
        <circle cx="-2.4" cy="-116" r="2.2" fill="#80533A" />
        <path d="M-3 -114 Q-2 -104.6 5.6 -104 Q12.4 -104.6 13.4 -112 Q9.6 -110.4 6.4 -111.4 Q2 -110.6 -3 -114 Z" fill="#D3CDC4" />
        <path d="M5 -112.6 q3.8 -1.8 7.8 0.2 q-3.8 0.8 -7.8 -0.2 Z" fill="#E2DDD5" />
        <circle cx="8.6" cy="-118.6" r="1.05" fill="#1E1916" />
        <path d="M6.4 -121.4 q2.4 -1 4.6 0" fill="none" stroke="#CFC9C0" strokeWidth="1" strokeLinecap="round" />
        <path d="M-9.2 -114 Q-11 -118 -9 -122 L-7 -121 Q-8 -118 -7 -114 Z" fill="#CFC9C0" />
        {/* charcoal wool cap, rolled at the edge */}
        <path d="M-9 -120 Q-9.6 -132.6 2 -133.4 Q13.6 -132.8 13.8 -121.4 Q3 -124.6 -9 -120 Z" fill="#3C3A3E" />
        <path d="M-9.6 -119.6 Q3 -124.4 14.2 -121 L13.8 -124.4 Q3 -127.6 -9.4 -123.2 Z" fill="#4C4A4F" />
        {/* near arm, raised, holding the wool */}
        <path d="M7 -95 Q21 -88 24.6 -102" fill="none" stroke="#8C8070" strokeWidth="6.4" strokeLinecap="round" />
        <circle cx="25" cy="-105" r="3.3" fill={MAMA_SKIN} />
        <g fill="#EFE8DA">
          <circle cx="22" cy="-111" r="4.2" />
          <circle cx="27.4" cy="-113.4" r="4.6" />
          <circle cx="32" cy="-110" r="3.8" />
          <circle cx="26.6" cy="-108.6" r="3.4" />
        </g>
        <path d="M18.6 -111 q1.6 -3.6 5 -3.4 M28 -116.6 q3 -0.4 4.6 2" fill="none" stroke="#D2C9B8" strokeWidth="0.9" />
        {/* the yarn, and the takula turning on it */}
        <path d="M29.4 -107 L44 -62" stroke="#EFE8DA" strokeWidth="0.9" />
        <path d="M44 -62 L44.6 -28" stroke="#8A6440" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="44.5" cy="-36" rx="6.4" ry="2.3" fill="#6B4A30" />
        <ellipse cx="44.5" cy="-36.6" rx="6.4" ry="1.4" fill="#86603F" />
        <path d="M41.8 -47 l5 -2 M41.8 -50.6 l5 -2 M41.8 -43.4 l5 -2" stroke="#E6DDCB" strokeWidth="1.2" />
      </g>

      {/* the young shepherd, leaning on his staff, looking down at the village */}
      <g transform="translate(440 592) scale(1.62)">
        <path d="M-9 0 L-7 -50 L0 -50 L-2 0 Z" fill="#3E4048" />
        <path d="M3 0 L2 -50 L10 -50 L12 0 Z" fill="#474951" />
        <path d="M-8.4 -4 L-2.2 -6 M-8.2 -9 L-2 -11 M-8 -14 L-1.8 -16 M3.2 -4 L11.6 -6 M3 -9 L11.4 -11 M3 -14 L11.2 -16" stroke="#B9B0A2" strokeWidth="1.6" />
        <ellipse cx="-3" cy="0.5" rx="7" ry="2.6" fill="#221D1B" />
        <ellipse cx="10" cy="0.5" rx="7" ry="2.6" fill="#221D1B" />
        <path d="M-9 -104 Q-17 -88 -18.6 -72" fill="none" stroke="#CFC5B1" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="-18.8" cy="-69.4" r="3.5" fill={HIS_SKIN} />
        {/* the chola, belted with a maroon sash */}
        <path d="M-15 -38 L-12 -108 Q0 -114 13 -108 L17 -38 Q1 -34 -15 -38 Z" fill="#E2D9C6" />
        <path d="M8 -108 L10 -37" stroke="#C4B9A2" strokeWidth="1.4" />
        <path d="M-15 -42 Q1 -38 16.8 -42" fill="none" stroke="#C4B9A2" strokeWidth="1.4" />
        <path d="M-13.2 -77 L15 -77 L15.4 -70 L-13.5 -70 Z" fill="#6E2E34" />
        <path d="M-11 -71 L-14 -56 L-9 -57 Z" fill="#5E262C" />
        {/* the rust pankhi over his back shoulder */}
        <path d="M-12.8 -107 Q-2 -114 9 -109.4 Q3 -100 -5 -94 Q-12 -84 -16 -66 L-14.4 -96 Z" fill="#A4532F" />
        <path d="M-13.2 -100 Q-4 -106 5 -105 M-14.4 -88 Q-9 -94 -4 -96" fill="none" stroke="#C47A4A" strokeWidth="1.1" />
        {/* head */}
        <rect x="-3" y="-122" width="7" height="12" fill={HIS_SKIN} />
        <circle cx="1" cy="-129" r="10.5" fill={HIS_SKIN} />
        <path d="M10.6 -131 q3 2.4 0.3 4.4 Z" fill={HIS_SKIN} />
        <path d="M-10 -127 Q-11 -137 -2 -138.6 L-1 -134 Q-7 -132 -6.6 -126 Z" fill="#231C1A" />
        <path d="M-9.5 -131 Q-11 -124 -7 -119 L-4 -121 Q-7 -126 -6 -131 Z" fill="#231C1A" />
        <circle cx="-4.5" cy="-127.5" r="2.1" fill="#B9875F" />
        <circle cx="6.4" cy="-130" r="1.1" fill="#1E1916" />
        <path d="M4.6 -133.4 q2.4 -1 4.6 0.2" fill="none" stroke="#231C1A" strokeWidth="1" strokeLinecap="round" />
        <path d="M6.6 -122.4 q1.8 0.8 3.4 -0.2" fill="none" stroke="#9C5E46" strokeWidth="1" strokeLinecap="round" />
        {/* grey wool cap */}
        <path d="M-10.6 -133 L-10.6 -139.6 Q1 -146 12.6 -139.6 L12.6 -133 Q1 -136 -10.6 -133 Z" fill="#6E6C72" />
        <path d="M-10.8 -133 Q1 -136 12.8 -133 L12.7 -137 Q1 -140 -10.7 -137 Z" fill="#4E4C52" />
        {/* the staff, and his hand on it */}
        <path d="M19 -142 L28 2" stroke="#6E5236" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M9.4 -102.6 Q19 -96 21.8 -84.6" fill="none" stroke="#E2D9C6" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="22.6" cy="-82" r="3.6" fill={HIS_SKIN} />
      </g>

      {/* firelight on the near side of everything */}
      <circle cx="262" cy="540" r="120" fill="url(#mr-fire)" opacity="0.45" />

      <CoverTitle lines={['Mama rauniya']} overline="GANGAADYA GARHWALI" color="#F6EEDD" overlineColor="#D6C9DE" />
    </svg>
  );
}
