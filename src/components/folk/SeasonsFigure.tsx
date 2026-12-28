/**
 * Where Dawa's flock went through the year: up to the high pastures of
 * Pabang in summer, down to the lower grazing at Gunsa in winter.
 */
const TRAIL = 'M196 131 C236 146 214 160 262 170 C318 181 292 195 350 204 C410 214 392 228 452 239 C500 248 526 258 584 262';
const SHEEP: [number, number][] = [[226, 148], [284, 179], [334, 199], [398, 219], [474, 245]];
const TUFTS: [number, number][] = [[30, 130], [62, 124], [98, 121], [136, 122], [168, 125], [206, 131], [48, 140], [116, 134], [154, 138]];

function Sheep({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0" rx="7.5" ry="4.6" fill="#F4F1EA" stroke="#8B8173" strokeWidth="0.8" />
      <circle cx="7.4" cy="-1.2" r="2.5" fill="#3A3430" />
    </g>
  );
}

export default function SeasonsFigure() {
  return (
    <figure className="fs-figure">
      <svg viewBox="0 0 720 330" role="img" aria-labelledby="fs-seasons-title" className="fs-figure-art">
        <title id="fs-seasons-title">
          A mountainside: the high pastures of Pabang near the top, where the flock grazed in summer, and Gunsa on the
          valley floor below, where it went in winter. A trail with sheep on it runs between them.
        </title>
        <defs>
          <linearGradient id="fs-seasons-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#93A982" />
            <stop offset="0.45" stopColor="#B5A27C" />
            <stop offset="1" stopColor="#9EA39A" />
          </linearGradient>
          <marker id="fs-seasons-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1 1 L9 5 L1 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* the far range, snow on its tops */}
        <path d="M0 150 L60 112 L110 128 L170 72 L232 106 L300 60 L370 110 L432 92 L500 140 L560 120 L640 160 L720 138 L720 330 L0 330 Z" fill="#D9E0E0" />
        <path d="M152 88 L170 72 L188 86 L178 84 L170 90 L162 85 Z" fill="#F6F8F8" />
        <path d="M280 76 L300 60 L322 78 L310 75 L300 82 L290 77 Z" fill="#F6F8F8" />

        {/* the mountainside: Pabang's shelf at the top, Gunsa's floor at the bottom */}
        <path
          d="M0 128 C40 120 90 118 140 122 C190 126 220 130 250 140 C320 168 380 210 450 238 C490 254 520 262 560 264 L720 266 L720 330 L0 330 Z"
          fill="url(#fs-seasons-ground)"
        />

        {/* grass and the two flowers on the high pasture */}
        {TUFTS.map(([x, y], i) => (
          <path key={i} d={`M${x - 4} ${y} q2 -7 4 -9 M${x} ${y} q0 -8 1 -11 M${x + 4} ${y} q-1 -6 -3 -9`} stroke="#5E7A55" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        ))}
        {[[44, 127], [86, 129], [128, 127], [180, 133]].map(([x, y], i) => (
          <circle key={`z${i}`} cx={x} cy={y} r="2.6" fill="#8A7CC0" />
        ))}
        {[[70, 132], [110, 126], [150, 131], [196, 138]].map(([x, y], i) => (
          <g key={`p${i}`}>
            <circle cx={x} cy={y} r="3" fill="#F7F5EE" />
            <circle cx={x} cy={y} r="1.2" fill="#6F8A5E" />
          </g>
        ))}

        {/* bare winter trees on the valley floor */}
        {[600, 646, 690].map((x) => (
          <path key={x} d={`M${x} 266 L${x} 238 M${x} 250 L${x - 7} 242 M${x} 246 L${x + 6} 238 M${x} 256 L${x + 8} 250`} stroke="#6B5238" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        ))}

        {/* the trail and the flock on it */}
        <path d={TRAIL} fill="none" stroke="#6B5238" strokeWidth="2.2" strokeDasharray="1 6" strokeLinecap="round" />
        {SHEEP.map(([x, y]) => (
          <Sheep key={x} x={x} y={y} />
        ))}

        {/* the year's two moves */}
        <g className="fs-fig-arrow fs-fig-arrow--up">
          <path d="M540 214 C460 170 360 122 262 104" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#fs-seasons-arrow)" />
          <text x="386" y="138" transform="rotate(-19 386 138)" className="fs-fig-hand">up, in summer</text>
        </g>
        <g className="fs-fig-arrow fs-fig-arrow--down">
          <path d="M214 172 C290 240 400 280 540 292" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#fs-seasons-arrow)" />
          <text x="300" y="268" transform="rotate(17 300 268)" className="fs-fig-hand">down, in winter</text>
        </g>

        {/* places */}
        <circle cx="206" cy="50" r="11" fill="#E2C27A" />
        <text x="30" y="62" className="fs-fig-place">PABANG</text>
        <text x="30" y="86" className="fs-fig-hand">the high pastures</text>

        <g transform="translate(690 190)" stroke="#7F96A8" strokeWidth="1.6" strokeLinecap="round">
          <path d="M0 -10 L0 10 M-8.7 -5 L8.7 5 M-8.7 5 L8.7 -5" />
        </g>
        <text x="560" y="196" className="fs-fig-place">GUNSA</text>
        <text x="560" y="220" className="fs-fig-hand">the winter grazing</text>
      </svg>
      <figcaption className="fs-figure-cap">
        Where the flock went: up to Pabang in summer, down to Gunsa in winter.
      </figcaption>
    </figure>
  );
}
