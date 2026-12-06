import { fillDown, peakDetail, ridge, trees, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Layun cho bhaag chaati.
 * A winter afternoon. An old man sits on the doorstep of the house he built,
 * hands cupped in his lap. What he raised has turned on him: the dog he raised
 * stands growling at him, and the cow tied at the post lowers her horns.
 * Long shadows across the stone courtyard.
 */

const FAR: Pt[] = [[0, 250], [70, 214], [140, 238], [210, 192], [280, 236], [350, 206], [420, 232], [490, 184], [550, 226], [600, 212]];
const FAR_PEAKS = [1, 3, 5, 7].map((i) => peakDetail(FAR[i], FAR[i - 1], FAR[i + 1], 0.6));
const MID = ridge([[0, 292], [100, 278], [200, 296], [300, 276], [400, 290], [500, 272], [600, 286]], 12, 4, 21);
const NEAR = ridge([[0, 362], [150, 348], [300, 360], [450, 342], [600, 354]], 12, 3, 23);

/* slate shingles on the roof, row by row */
const SHINGLES = [266, 284, 302, 320].map((y, row) => {
  const half = ((y - 248) / 86) * 145;
  let d = `M${(165 - half).toFixed(1)} ${y} L${(165 + half).toFixed(1)} ${y} `;
  for (let x = 165 - half + (row % 2 ? 9 : 0); x < 165 + half; x += 18) d += `M${x.toFixed(1)} ${y} l0 -16 `;
  return d;
}).join('');

export default function LayunChoBhaagChaatiCover({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label="Layun cho bhaag chaati: on a winter afternoon an old man sits on the doorstep of his slate-roofed house, hands cupped in his lap, while the dog he raised growls at him and his cow lowers her horns"
    >
      <defs>
        <linearGradient id="lc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#AFC3D2" />
          <stop offset="0.55" stopColor="#E8E5DD" />
          <stop offset="1" stopColor="#F1D7B0" />
        </linearGradient>
        <radialGradient id="lc-glow">
          <stop offset="0" stopColor="#FDF0D2" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FDF0D2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lc-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF0EE" stopOpacity="0" />
          <stop offset="0.5" stopColor="#EEF0EE" stopOpacity="0.8" />
          <stop offset="1" stopColor="#EEF0EE" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill="url(#lc-sky)" />
      <circle cx="470" cy="290" r="110" fill="url(#lc-glow)" />
      <circle cx="470" cy="290" r="26" fill="#FDF0D2" />

      {/* winter snows */}
      <path d={fillDown(FAR, S)} fill="#B4C0CB" />
      {FAR_PEAKS.map((p, i) => <path key={`f${i}`} d={p.face} fill="#9AA9B6" opacity="0.6" />)}
      {FAR_PEAKS.map((p, i) => <path key={`c${i}`} d={p.cap} fill="#FFFFFF" />)}
      {FAR_PEAKS.map((p, i) => <path key={`s${i}`} d={p.capShade} fill="#DCE4EB" />)}
      <rect x="0" y="222" width={S} height="90" fill="url(#lc-mist)" />
      <path d={fillDown(MID, S)} fill="#8C9BA6" />
      <path d={trees(MID, 0, S, 8, 5, 11, 5)} fill="#8C9BA6" />
      <path d="M40 300 q20 -6 36 2 M230 296 q24 -8 44 2 M420 288 q20 -6 40 0" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      <rect x="0" y="282" width={S} height="70" fill="url(#lc-mist)" />
      <path d={fillDown(NEAR, S)} fill="#6E7E79" />
      <path d={trees(NEAR, 0, S, 14, 9, 18, 9)} fill="#6E7E79" />
      <rect x="0" y="352" width={S} height="70" fill="url(#lc-mist)" />

      {/* stone courtyard, low dry-stone wall at its edge */}
      <rect x="0" y="470" width={S} height={S - 470} fill="#B8B2A6" />
      <path d="M0 506 L600 498 M0 544 L600 538 M0 580 L600 576 M120 470 L114 506 M260 506 L256 544 M400 470 L396 506 M520 506 L516 544 M60 544 L56 580 M330 544 L326 580 M470 544 L466 580 M190 580 L188 600" fill="none" stroke="#A39D92" strokeWidth="2" />
      <path d="M300 470 L600 470 L600 452 L300 456 Z" fill="#8E877C" />
      <path d="M330 456 L330 470 M370 455 L370 470 M410 454 L410 470 M450 454 L450 470 M490 453 L490 470 M530 452 L530 470 M570 452 L570 470" stroke="#7A746A" strokeWidth="1.5" />

      {/* long winter shadows, cast away from the sun */}
      <path d="M150 478 L40 492 L36 500 L170 486 Z" fill="#3B3631" opacity="0.18" />
      <path d="M470 480 L360 492 L358 498 L478 484 Z" fill="#3B3631" opacity="0.16" />

      {/* the house he built */}
      <rect x="40" y="330" width="250" height="140" fill="#9A948B" />
      <rect x="40" y="358" width="250" height="8" fill="#6B4A2E" />
      <rect x="40" y="408" width="250" height="8" fill="#6B4A2E" />
      <rect x="40" y="454" width="250" height="8" fill="#6B4A2E" />
      <path d="M20 334 L165 248 L310 334 Z" fill="#5B6970" />
      <path d={SHINGLES} fill="none" stroke="#4A565C" strokeWidth="1.4" />
      <path d="M20 334 L310 334" stroke="#3F4A50" strokeWidth="5" strokeLinecap="round" />
      <rect x="60" y="370" width="40" height="34" fill="#2F2620" stroke="#6B4A2E" strokeWidth="4" />
      <rect x="232" y="370" width="40" height="34" fill="#2F2620" stroke="#6B4A2E" strokeWidth="4" />
      <rect x="148" y="378" width="60" height="92" fill="#33261F" stroke="#6B4A2E" strokeWidth="5" />
      <rect x="140" y="370" width="76" height="8" fill="#6B4A2E" />
      <rect x="134" y="466" width="88" height="10" fill="#A9A296" />

      {/* the cattle post */}
      <rect x="466" y="404" width="9" height="76" fill="#6B4A2E" />

      {/* the cow he raised, tied at the post, head lowered, horns toward him */}
      <ellipse cx="424" cy="490" rx="44" ry="6" fill="#3B3631" opacity="0.18" />
      <g transform="translate(420 488)">
        <path d="M36 -52 q7 10 4 28" fill="none" stroke="#5A3D2B" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="40" cy="-22" rx="2.6" ry="4.5" fill="#3E2A1E" />
        <rect x="-24" y="-34" width="6" height="32" fill="#5A3D2B" />
        <rect x="20" y="-34" width="6" height="32" fill="#5A3D2B" />
        <rect x="-30" y="-60" width="68" height="32" rx="13" fill="#6B4A34" />
        <rect x="-14" y="-34" width="6" height="32" fill="#634431" />
        <rect x="28" y="-34" width="6" height="32" fill="#634431" />
        <path d="M-25 -2 h7 v3 h-7 Z M-15 -2 h7 v3 h-7 Z M19 -2 h7 v3 h-7 Z M27 -2 h7 v3 h-7 Z" fill="#2E211A" />
        <path d="M-28 -56 L-46 -40 L-40 -27 L-24 -34 Z" fill="#6B4A34" />
        <ellipse cx="-50" cy="-32" rx="11" ry="8" transform="rotate(-25 -50 -32)" fill="#6B4A34" />
        <ellipse cx="-58" cy="-25" rx="6" ry="5" fill="#8C6A52" />
        <ellipse cx="-42" cy="-41" rx="4.5" ry="2.2" transform="rotate(-30 -42 -41)" fill="#5A3D2B" />
        <circle cx="-52" cy="-35" r="1.3" fill="#1E1612" />
        <path d="M-48 -40 q-10 -6 -17 -2 M-43 -43 q-7 -8 -15 -8" fill="none" stroke="#EADFC6" strokeWidth="3" strokeLinecap="round" />
        <path d="M-35 -39 l6 0 l2 9 l-10 0 Z" fill="#C9A24A" />
        <path d="M-67 -31 l-7 -2 M-67 -25 l-8 1" stroke="#5A4A3E" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </g>
      <path d="M389 442 Q430 408 471 418" fill="none" stroke="#8C7552" strokeWidth="2.5" strokeLinecap="round" />

      {/* the dog he raised, standing and growling at him */}
      <ellipse cx="300" cy="502" rx="28" ry="5" fill="#3B3631" opacity="0.18" />
      <g transform="translate(302 500)">
        <path d="M20 -20 q9 -9 6 -22" fill="none" stroke="#A97E52" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="12" y="-14" width="5" height="16" fill="#8E6640" />
        <rect x="-15" y="-14" width="5" height="16" fill="#8E6640" />
        <ellipse cx="0" cy="-17" rx="24" ry="9.5" fill="#A97E52" />
        <ellipse cx="-12" cy="-12" rx="9" ry="5" fill="#E9DCC6" />
        <rect x="18" y="-14" width="5" height="16" fill="#A97E52" />
        <rect x="-9" y="-14" width="5" height="16" fill="#A97E52" />
        <path d="M-12 -24 l3 -6 l3 5 l3 -6 l3 5 l3 -6 l3 6" fill="#8C6240" />
        <path d="M-16 -24 L-26 -32 L-30 -20 L-18 -14 Z" fill="#A97E52" />
        <circle cx="-30" cy="-28" r="8.5" fill="#A97E52" />
        <path d="M-27 -36 L-22 -27 L-31 -29 Z" fill="#7A5634" />
        <path d="M-36 -30 L-46 -27 L-46 -24 L-37 -22 Z" fill="#A97E52" />
        <path d="M-46 -24 L-36 -22 L-46 -19 Z" fill="#3A2420" />
        <path d="M-45 -24 l2 1.5 l2 -1.5 l2 1.5 l2 -1.5" fill="none" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="-33" cy="-30" r="1.4" fill="#2A2420" />
        <path d="M-52 -31 l-6 -3 M-53 -24 l-7 0 M-52 -17 l-6 3" stroke="#5A4A3E" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* the old man on his doorstep, hands cupped in his lap */}
      <g transform="translate(178 466) scale(1.35)">
        <path d="M-14 2 L-12 -16 L30 -16 Q38 -14 38 -6 L40 8 L28 8 L28 -2 L-14 2 Z" fill="#EDE9E0" />
        <path d="M26 6 L42 6 L42 11 L24 11 Z" fill="#3B2B22" />
        <path d="M-14 -12 L-10 -58 Q4 -64 16 -58 L18 -12 Z" fill="#EDE9E0" />
        <path d="M-10 -58 Q2 -62 12 -60 L14 -20 L-11 -18 Z" fill="#3F3A36" />
        <path d="M12 -54 Q20 -34 24 -20" fill="none" stroke="#E4DFD4" strokeWidth="9" strokeLinecap="round" />
        <path d="M18 -22 Q28 -12 38 -22 Q28 -18 18 -22 Z" fill="#8C6248" />
        <rect x="-2" y="-66" width="9" height="9" fill="#8C6248" />
        <circle cx="3" cy="-74" r="11" fill="#8C6248" />
        <path d="M-2 -71 Q5 -54 15 -69 L13 -74 Q6 -66 0 -73 Z" fill="#F3F0EA" />
        <path d="M-9 -80 L-8 -90 L14 -88 L15 -78 Q3 -82 -9 -80 Z" fill="#2E2B33" />
        <path d="M46 10 L30 -70" stroke="#6B4A2E" strokeWidth="3" strokeLinecap="round" />
        <path d="M30 -70 q-2 -8 6 -9" fill="none" stroke="#6B4A2E" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* a bare walnut branch at the edge of the frame */}
      <g fill="none" stroke="#5A4A3E" strokeLinecap="round">
        <path d="M600 92 C560 104 530 120 500 150" strokeWidth="6" />
        <path d="M540 116 C536 96 528 86 516 78" strokeWidth="3" />
        <path d="M512 140 C496 132 484 132 472 136" strokeWidth="3" />
        <path d="M500 150 C494 164 488 170 480 176" strokeWidth="2" />
      </g>

      <CoverTitle lines={['Layun cho', 'bhaag chaati']} />
    </svg>
  );
}
