import { fillDown, peakDetail, ridge, trees, type Pt } from '@/lib/landscape';
import { COVER as S, CoverTitle } from './shared';

/**
 * Cover — Layun cho bhaag chaati.
 * A winter afternoon. An old man sits on the doorstep of the house he built,
 * hands cupped in his lap, his dog lying beside him, the cattle post empty,
 * long shadows across the stone courtyard.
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
      aria-label="Layun cho bhaag chaati: on a winter afternoon an old man sits on the doorstep of his slate-roofed house, hands cupped in his lap, his dog beside him and the cattle post empty"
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

      {/* the empty cattle post and its bell */}
      <rect x="466" y="404" width="9" height="76" fill="#6B4A2E" />
      <path d="M475 416 q14 8 6 22 q-8 10 -2 18" fill="none" stroke="#8C7552" strokeWidth="2.5" />
      <path d="M476 440 l7 0 l3 12 l-13 0 Z" fill="#C9A24A" />

      {/* his dog, lying near him */}
      <g transform="translate(286 500)">
        <ellipse cx="0" cy="0" rx="30" ry="11" fill="#A97E52" />
        <ellipse cx="-6" cy="3" rx="14" ry="6" fill="#E9DCC6" />
        <circle cx="-30" cy="-7" r="9.5" fill="#A97E52" />
        <ellipse cx="-38" cy="-4" rx="6" ry="4" fill="#A97E52" />
        <path d="M-27 -15 L-22 -6 L-31 -8 Z" fill="#7A5634" />
        <circle cx="-42" cy="-5" r="1.6" fill="#2A2420" />
        <rect x="-44" y="6" width="22" height="5" rx="2.5" fill="#A97E52" />
        <path d="M28 -2 q14 -4 16 -14" fill="none" stroke="#A97E52" strokeWidth="5" strokeLinecap="round" />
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
