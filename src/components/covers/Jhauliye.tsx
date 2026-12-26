import { peakDetail, polygon, ridge, seeded, trees, fillDown, yAt, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Jhauliye.
 * High on the old trade road above the Sutlej gorge, the Wangtu bridge far
 * below and the road climbing on toward Cina, as Kinnaur was once called.
 * A trader, his pony loaded with wool bales and a sack of salt, has asked a
 * girl the way. She points him down to the bridge; he isn't looking where
 * she points. He is looking at her, his hand at the cap he has tilted for her.
 */

const FAR: Pt[] = [[0, 240], [90, 226], [170, 236], [240, 206], [300, 218], [372, 128], [430, 176], [480, 158], [540, 190], [600, 170]];
const FAR_PEAKS = [3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.42));
const MIDFAR = ridge([[0, 262], [120, 250], [230, 258], [340, 244], [460, 240], [600, 230]], 12, 4, 301);

/* the gorge: a lit wall on the left, a shaded one on the right, the river between */
const LW = ridge([[0, 168], [50, 170], [110, 186], [170, 206], [220, 232], [262, 262], [300, 294], [332, 322]], 10, 3, 307);
const RW = ridge([[414, 322], [440, 292], [470, 262], [506, 226], [548, 196], [600, 178]], 10, 3, 311);
const FORE = ridge([[0, 416], [150, 408], [300, 402], [450, 398], [600, 392]], 12, 3, 313);

const rng = seeded(317);

/* scattered deodar and chilgoza on the gorge walls */
function slopeTrees(line: Pt[], from: number, to: number, n: number) {
  return Array.from({ length: n }, () => {
    const x = from + rng() * (to - from);
    const y = yAt(line, x) + 8 + rng() * 150;
    const h = 8 + rng() * 8;
    return { x, y, h };
  }).filter((t) => t.y < yAt(FORE, t.x) - 2);
}
const LEFT_TREES = slopeTrees(LW, 8, 330, 70).filter((t) => t.x < 300 + (t.y - 294) * 0.6);
const RIGHT_TREES = slopeTrees(RW, 420, 596, 46).filter((t) => t.x > 440 - (t.y - 292) * 0.5);

/* strata on the rock, running down toward the river */
const LEFT_STRATA = Array.from({ length: 16 }, () => {
  const x = 10 + rng() * 250;
  return { x, y: yAt(LW, x) + 12 + rng() * 130, w: 30 + rng() * 40 };
});
const RIGHT_STRATA = Array.from({ length: 11 }, () => {
  const x = 470 + rng() * 120;
  return { x, y: yAt(RW, x) + 12 + rng() * 120, w: 24 + rng() * 30 };
});

const CURLS = Array.from({ length: 10 }, () => {
  const y = 326 + rng() * 64;
  const half = 30 - (y - 322) * 0.22;
  return { x: 374 - half + 4 + rng() * (half * 2 - 14), y, w: 5 + rng() * 6 };
});
const TUFTS = Array.from({ length: 18 }, () => {
  const x = 10 + rng() * 580;
  return { x, y: yAt(FORE, x) + 18 + rng() * 50 };
});
const PEBBLES = Array.from({ length: 18 }, () => ({ x: rng() * 600, y: 500 + rng() * 94, rx: 3 + rng() * 5 }));

/* the Wangtu bridge: hangers from the cable down to the deck */
const HANGERS = Array.from({ length: 13 }, (_, i) => {
  const x = 315 + i * 8.9;
  const t = (x - 306) / 125;
  return { x, y: 278 + 44 * t * (1 - t) };
});

/* him: wheatish, a walnut wool coat, mustard sash, cream cap with a green velvet band */
const HIS_SKIN = '#CF9D76';
/* her: fair, a slate wool dohru with a patterned border, green sash, saffron headscarf */
const HER_SKIN = '#EDC9A8';

export default function JhauliyeCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Jhauliye: high on a mountain road above the Sutlej gorge, a girl points a trader down to the Wangtu bridge, but he is looking at her, tilting his cap, his pony loaded with wool behind him"
    >
      <defs>
        <linearGradient id="jh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C6D8E4" />
          <stop offset="0.55" stopColor="#EAE8DD" />
          <stop offset="1" stopColor="#F2E3C6" />
        </linearGradient>
        <radialGradient id="jh-glow">
          <stop offset="0" stopColor="#FFF4DA" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF4DA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jh-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF0EA" stopOpacity="0" />
          <stop offset="0.5" stopColor="#EEF0EA" stopOpacity="0.72" />
          <stop offset="1" stopColor="#EEF0EA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="jh-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A9C6C3" />
          <stop offset="1" stopColor="#7AA3A6" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#jh-sky)" />
      <circle cx="528" cy="86" r="84" fill="url(#jh-glow)" />
      <circle cx="528" cy="86" r="18" fill="#FFF4DA" />

      {/* the snows, toward Tibet */}
      <path d={fillDown(FAR, S)} fill="#B6C3CF" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#9AAAB8" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FFFFFF" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#DCE4EB" />)}
      <rect x="0" y="210" width={S} height="80" fill="url(#jh-mist)" />
      <path d={fillDown(MIDFAR, S)} fill="#AEB6B3" />
      <path d={trees(MIDFAR, 0, S, 16, 4, 8, 303)} fill="#9AA5A0" />
      <rect x="0" y="236" width={S} height="56" fill="url(#jh-mist)" />

      {/* the Sutlej, far down in the gorge */}
      <path d={polygon([[326, 312], [422, 312], [392, 424], [356, 424]])} fill="url(#jh-water)" />
      {CURLS.map((c, i) => (
        <path
          key={`w${i}`}
          d={`M${c.x.toFixed(1)} ${c.y.toFixed(1)} q${(c.w / 2).toFixed(1)} -3 ${c.w.toFixed(1)} 0`}
          fill="none"
          stroke="#EEF5F3"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.8"
        />
      ))}

      {/* the gorge walls */}
      <path d={polygon([...LW, [356, 372], [362, 424], [362, 600], [0, 600]])} fill="#B9A688" />
      {LEFT_STRATA.map((s, i) => (
        <path key={`ls${i}`} d={`M${s.x.toFixed(1)} ${s.y.toFixed(1)} q${(s.w / 2).toFixed(1)} 4 ${s.w.toFixed(1)} 14`} fill="none" stroke="#A79377" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      ))}
      {LEFT_TREES.map((t, i) => (
        <path key={`lt${i}`} d={`M${t.x.toFixed(1)} ${(t.y - t.h).toFixed(1)} L${(t.x + t.h * 0.3).toFixed(1)} ${t.y.toFixed(1)} L${(t.x - t.h * 0.3).toFixed(1)} ${t.y.toFixed(1)} Z`} fill="#5C6C4F" />
      ))}
      <path d={polygon([...RW, [600, 600], [386, 600], [386, 424], [392, 372]])} fill="#978572" />
      {RIGHT_STRATA.map((s, i) => (
        <path key={`rs${i}`} d={`M${s.x.toFixed(1)} ${s.y.toFixed(1)} q${(-s.w / 2).toFixed(1)} 4 ${(-s.w).toFixed(1)} 14`} fill="none" stroke="#87765F" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      ))}
      {RIGHT_TREES.map((t, i) => (
        <path key={`rt${i}`} d={`M${t.x.toFixed(1)} ${(t.y - t.h).toFixed(1)} L${(t.x + t.h * 0.3).toFixed(1)} ${t.y.toFixed(1)} L${(t.x - t.h * 0.3).toFixed(1)} ${t.y.toFixed(1)} Z`} fill="#4F5D45" />
      ))}

      {/* the road: along the left wall, over the bridge, and on up toward Cina (Kinnaur) */}
      <path d="M0 214 C60 222 130 240 190 256 S270 288 304 299" fill="none" stroke="#8C7A62" strokeWidth="2" transform="translate(0 2.6)" />
      <path d="M0 214 C60 222 130 240 190 256 S270 288 304 299" fill="none" stroke="#EAE0CA" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M435 299 C460 288 490 270 515 250 S570 214 600 204" fill="none" stroke="#7A6A56" strokeWidth="2" transform="translate(0 2.6)" />
      <path d="M435 299 C460 288 490 270 515 250 S570 214 600 204" fill="none" stroke="#DCD1BA" strokeWidth="3.4" strokeLinecap="round" />

      {/* the Wangtu bridge */}
      <g>
        <path d="M306 278 Q368.5 300 431 278" fill="none" stroke="#3E4650" strokeWidth="1.6" />
        {HANGERS.map((h, i) => <path key={`h${i}`} d={`M${h.x.toFixed(1)} ${h.y.toFixed(1)} L${h.x.toFixed(1)} 297`} stroke="#3E4650" strokeWidth="0.9" />)}
        <rect x="301" y="296.5" width="136" height="3.4" fill="#3E4650" />
        <path d="M306 294 L431 294" stroke="#3E4650" strokeWidth="0.9" />
        <rect x="303.7" y="276" width="4.6" height="22" fill="#4A535E" />
        <rect x="428.7" y="276" width="4.6" height="22" fill="#4A535E" />
      </g>

      {/* the near hillside, dry gold, and the road the two stand on */}
      <path d={fillDown(FORE, S)} fill="#C8B27E" />
      <path d={`M0 ${yAt(FORE, 0) + 10} Q300 ${yAt(FORE, 300) + 2} 600 ${yAt(FORE, 600) + 4}`} fill="none" stroke="#B49E6C" strokeWidth="3" opacity="0.6" />
      {TUFTS.map((t, i) => (
        <path key={`t${i}`} d={`M${t.x.toFixed(1)} ${t.y.toFixed(1)} l-4 -9 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l0 -11 M${t.x.toFixed(1)} ${t.y.toFixed(1)} l4 -9`} stroke="#9C8A58" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      {[[214, 444, 12], [580, 436, 10]].map(([x, y, r], i) => (
        <g key={`rk${i}`}>
          <path d={`M${x - r} ${y + 3} Q${x - r * 0.7} ${y - r * 0.8} ${x} ${y - r * 0.85} Q${x + r * 0.8} ${y - r * 0.6} ${x + r} ${y + 3} Z`} fill="#9C978B" />
          <path d={`M${x - r * 0.4} ${y - r * 0.55} Q${x} ${y - r * 0.85} ${x + r * 0.5} ${y - r * 0.5}`} fill="none" stroke="#B5B0A4" strokeWidth="2" />
        </g>
      ))}
      {/* a cairn of stones by the road, the way travellers leave them */}
      <ellipse cx="42" cy="476" rx="17" ry="6" fill="#8F8B80" />
      <ellipse cx="41" cy="467" rx="13" ry="5" fill="#A7A398" />
      <ellipse cx="43" cy="459" rx="9.5" ry="4" fill="#8C887E" />
      <ellipse cx="42" cy="452" rx="6" ry="3" fill="#B5B1A6" />

      <path d={polygon([[0, 486], [200, 478], [400, 470], [600, 460], [600, 600], [0, 600]])} fill="#DDCFB0" />
      <path d="M0 486 L200 478 L400 470 L600 460" fill="none" stroke="#B9A57A" strokeWidth="2.4" />
      {PEBBLES.map((p, i) => <ellipse key={`p${i}`} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} rx={p.rx.toFixed(1)} ry={(p.rx * 0.5).toFixed(1)} fill="#C9BC9C" />)}

      {/* the pony, loaded with wool and salt */}
      <g transform="translate(510 590) scale(-1.9 1.9)">
        <path d="M-35 -60 Q-47 -50 -43 -26" fill="none" stroke="#3A2A20" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M-34 -58 Q-42 -46 -38 -30" fill="none" stroke="#4A3828" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M-23 -40 L-21 -2 L-17 -2 L-17 -40 Z" fill="#5A3E2C" />
        <path d="M27 -40 L29 -2 L33 -2 L32 -40 Z" fill="#5A3E2C" />
        <rect x="-21.5" y="-2.6" width="5" height="2.6" fill="#2B2420" />
        <rect x="28.5" y="-2.6" width="5" height="2.6" fill="#2B2420" />
        <path d="M-36 -50 Q-38 -68 -18 -70 L20 -70 Q36 -70 40 -58 Q42 -44 30 -40 L-26 -40 Q-36 -42 -36 -50 Z" fill="#7A5A40" />
        <path d="M-31 -42 Q-33 -22 -28 -12 L-27 -2 L-23 -2 L-23 -14 Q-24 -26 -20 -40 Z" fill="#6E4E36" />
        <path d="M19 -42 L20 -2 L24.5 -2 L25 -42 Z" fill="#6E4E36" />
        <rect x="-27.6" y="-2.6" width="5" height="2.6" fill="#2B2420" />
        <rect x="19.6" y="-2.6" width="5" height="2.6" fill="#2B2420" />
        <path d="M26 -66 Q32 -84 42 -96 L52 -90 Q44 -76 40 -58 Z" fill="#7A5A40" />
        <path d="M40 -98 Q46 -104 53 -99 L66 -84 Q69 -78 63 -76 L58 -77 Q52 -80 47 -86 Z" fill="#7A5A40" />
        <path d="M60 -83 Q68 -83 66 -76.5 L60 -76.5 Z" fill="#5E432F" />
        <path d="M43 -99 L41 -108 L47 -101 Z" fill="#6A4C35" />
        <circle cx="53.4" cy="-93" r="1.1" fill="#1F1814" />
        <path d="M24 -66 Q28 -86 40 -100 L43 -97 Q32 -84 28 -64 Z" fill="#3A2A20" />
        <path d="M48 -97 L56 -84 M56 -84 L62 -80" fill="none" stroke="#8B2E25" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="58" cy="-81" r="1.4" fill="none" stroke="#C7A04A" strokeWidth="0.9" />
        {/* striped saddle blanket */}
        <path d="M-22 -72 L18 -72 L20 -55 L-24 -55 Z" fill="#A6452E" />
        <path d="M-23 -66 L19 -66 M-23.5 -60 L19.5 -60" stroke="#E0B04A" strokeWidth="1.4" />
        <path d="M-5 -56 Q-3 -48 -1 -41" fill="none" stroke="#5A3E2C" strokeWidth="2" />
        {/* wool bales, roped: the far one peeking over its back */}
        <path d="M-14 -70 Q-18 -86 -9 -93 L9 -92 Q17 -86 14 -70 Z" fill="#D6CCB6" />
        <path d="M-25 -66 Q-29 -80 -23 -93 Q-12 -100 4 -98 Q17 -96 16 -84 Q18 -72 12 -62 Q-7 -58 -25 -66 Z" fill="#ECE4D2" />
        <path d="M-13 -98.6 Q-16 -80 -12 -60.4 M3 -98 Q6 -80 2 -59.6 M-27.5 -80 Q-5 -76 17 -80" fill="none" stroke="#B5A88C" strokeWidth="1.3" />
        <path d="M-21 -88 q2 -2 4 0 M-7 -91 q2 -2 4 0 M7 -87 q2 -2 4 0 M-19 -71 q2 -2 4 0 M-5 -69 q2 -2 4 0 M8 -72 q2 -2 4 0" fill="none" stroke="#D6CAB0" strokeWidth="1" />
        {/* and a sack of salt on top */}
        <path d="M-18 -97 Q-20 -108 -8 -108 L4 -108 Q12 -107 10 -97 Z" fill="#D8D5CE" />
        <path d="M10 -103 l4 -3" stroke="#9C978C" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* the lead rope, from the pony's halter to his hand */}
      <path d="M400 437 Q372 482 334 477" fill="none" stroke="#7A6448" strokeWidth="1.7" strokeLinecap="round" />

      {/* him: looking at her, his hand at the cap he has tilted */}
      <g transform="translate(300 590) scale(-1.62 1.62)">
        <path d="M-9 0 L-7 -50 L0 -50 L-2 0 Z" fill="#CFC6B4" />
        <path d="M3 0 L2 -50 L10 -50 L12 0 Z" fill="#DCD4C3" />
        <ellipse cx="-3" cy="0.5" rx="7" ry="2.6" fill="#2B2420" />
        <ellipse cx="10" cy="0.5" rx="7" ry="2.6" fill="#2B2420" />
        <path d="M-9 -104 Q-18 -88 -21 -72" fill="none" stroke="#4A392C" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="-21" cy="-70" r="3.6" fill={HIS_SKIN} />
        <path d="M-15 -38 L-12 -108 Q0 -114 13 -108 L17 -38 Q1 -34 -15 -38 Z" fill="#5B4636" />
        <path d="M8 -108 L10 -37" stroke="#46352A" strokeWidth="1.4" />
        <path d="M-13.2 -77 L15 -77 L15.4 -70 L-13.5 -70 Z" fill="#C7A04A" />
        <path d="M11 -71 L14.5 -54 L9.5 -55 Z" fill="#B48C3A" />
        <path d="M-5 -110.5 L1 -104 L7 -110.5" fill="none" stroke="#E4DED0" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="-3" y="-122" width="7" height="12" fill={HIS_SKIN} />
        <circle cx="1" cy="-129" r="10.5" fill={HIS_SKIN} />
        <path d="M10.6 -131 q3 2.4 0.3 4.4 Z" fill={HIS_SKIN} />
        <path d="M-10 -127 Q-11 -138 -2 -139.6 L-1 -134 Q-7 -132 -6.6 -126 Z" fill="#2A2220" />
        <path d="M-9.5 -131 Q-11 -124 -7 -119 L-4 -121 Q-7 -126 -6 -131 Z" fill="#2A2220" />
        <circle cx="-4.5" cy="-127.5" r="2.1" fill="#BD8A64" />
        <circle cx="6.4" cy="-129.6" r="1.1" fill="#231D1A" />
        <path d="M5 -124.6 q3 1.5 6 -0.3" fill="none" stroke="#2A2220" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M7 -121.6 q1.8 0.9 3.4 0" fill="none" stroke="#A4614A" strokeWidth="0.9" strokeLinecap="round" />
        <circle cx="4.8" cy="-125.5" r="2.6" fill="#D98C72" opacity="0.4" />
        {/* the cap: cream felt, green velvet band, set at a tilt */}
        <g transform="rotate(13 1 -136)">
          <path d="M-10.5 -134 L-10 -149 Q1 -152 12 -149 L12.5 -134 Z" fill="#E7E1D3" />
          <path d="M-10 -149 Q1 -152.6 12 -149 Q1 -146.4 -10 -149 Z" fill="#D3CBB9" />
          <path d="M-11 -133 L-10.7 -141 Q1 -143.5 12.3 -141 L12.6 -133 Q1 -131 -11 -133 Z" fill="#2E6B47" />
          <path d="M-10.7 -141 Q1 -143.5 12.3 -141" fill="none" stroke="#C7A04A" strokeWidth="1" />
          <circle cx="9.4" cy="-137.6" r="1.7" fill="#C8443A" />
        </g>
        <path d="M8 -104 Q24 -114 16.5 -135" fill="none" stroke="#5B4636" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="16.4" cy="-138" r="3.6" fill={HIS_SKIN} />
      </g>

      {/* her: pointing him the way, down to the bridge */}
      <g transform="translate(128 590) scale(-1.62 1.62)">
        <path d="M-15 -2 L-12 -104 Q0 -110 12 -104 L16 -2 Q0 2 -15 -2 Z" fill="#3E4A5A" />
        <path d="M-4 -60 L-6 -12 M6 -60 L7 -12" stroke="#344050" strokeWidth="1.3" />
        <path d="M-15 -2 Q0 2 16 -2 L15.6 -13 Q0 -9 -14.6 -13 Z" fill="#B8452F" />
        <path d="M-13.5 -6 l2.7 -3 l2.7 3 l2.7 -3 l2.7 3 l2.7 -3 l2.7 3 l2.7 -3 l2.7 3 l2.7 -3 l2.7 3" fill="none" stroke="#E8C45A" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M-14.6 -13 Q0 -9 15.6 -13" fill="none" stroke="#3E7A54" strokeWidth="1.4" />
        <ellipse cx="-9" cy="0.6" rx="6" ry="2.4" fill="#2B2420" />
        <ellipse cx="4" cy="0.6" rx="6" ry="2.4" fill="#2B2420" />
        <path d="M-13 -68 L14.3 -68 L14.5 -61 L-13.3 -61 Z" fill="#3E7A54" />
        <path d="M-11 -62 L-15 -45 L-9 -46 Z" fill="#356A48" />
        <path d="M-5 -106 L1 -98 L7 -106 Z" fill="#E9DFC9" />
        <path d="M8 -100 Q18 -86 11.5 -70" fill="none" stroke="#E9DFC9" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="11" cy="-68" r="3.4" fill={HER_SKIN} />
        <circle cx="-8" cy="-101" r="1.8" fill="#C8CCD2" />
        <circle cx="9" cy="-101" r="1.8" fill="#C8CCD2" />
        <path d="M-8 -101 Q0 -94 9 -101" fill="none" stroke="#C8CCD2" strokeWidth="1" />
        <rect x="-2.5" y="-117" width="8" height="11" fill={HER_SKIN} />
        <circle cx="1.5" cy="-123" r="10.5" fill={HER_SKIN} />
        <path d="M-8.6 -126 q-3 2.4 -0.4 4.6 Z" fill={HER_SKIN} />
        <path d="M-9.4 -126.6 Q-1.5 -130.4 7 -127.6 L6.8 -126.4 Q-1.5 -128.8 -9 -125.4 Z" fill="#2A2220" />
        {/* the saffron headscarf, knotted at the nape */}
        <path d="M-9.6 -127 Q-9 -137 2 -137.4 Q13.5 -136.8 13.4 -124 L12.8 -116.5 Q8.6 -120 7.2 -127.4 Q-1 -131 -9.6 -127 Z" fill="#D99A3A" />
        {[[0, -133], [6, -132.5], [10, -128.5], [-5, -131], [4, -128.8]].map(([x, y], i) => (
          <circle key={`d${i}`} cx={x} cy={y} r="0.9" fill="#F3D79A" />
        ))}
        <path d="M13 -117 L19.5 -103 L15.5 -102 Z" fill="#C28530" />
        <path d="M13.4 -117 L16.5 -99.5 L13.2 -99 Z" fill="#B97B2A" />
        <circle cx="13.4" cy="-117.5" r="2.6" fill="#C28530" />
        <circle cx="-4.2" cy="-123.4" r="1.05" fill="#231D1A" />
        <path d="M-6.4 -126 q2 -1 4 -0.2" fill="none" stroke="#5A4034" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M-7.5 -118.6 q2.4 1.2 4.6 -0.2" fill="none" stroke="#8A4A3E" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="-3.6" cy="-120" r="2.5" fill="#E3958A" opacity="0.5" />
        <circle cx="6.8" cy="-117.2" r="1.6" fill="none" stroke="#C8CCD2" strokeWidth="0.9" />
        {/* her arm, pointing down the road to the bridge */}
        <path d="M-7 -100 Q-22 -107 -35.5 -118.5" fill="none" stroke="#E9DFC9" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="-38" cy="-120.5" r="3.4" fill={HER_SKIN} />
        <path d="M-41 -122.2 L-47 -126" stroke={HER_SKIN} strokeWidth="2.1" strokeLinecap="round" />
      </g>

      <CoverTitle lines={['Jhauliye']} overline="MAHASUVI" />
    </svg>
  );
}
