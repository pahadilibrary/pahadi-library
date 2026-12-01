/** Pieces shared by the hand-drawn covers (600 × 600 canvas). */

export const COVER = 600;

export function CoverTitle({
  lines,
  color = '#2A2632',
  overlineColor = '#5A4F5E',
  overline = 'GARHWALI',
}: {
  lines: string[];
  color?: string;
  overlineColor?: string;
  overline?: string;
}) {
  return (
    <g>
      <text x="40" y="44" fill={overlineColor} fontSize="13" fontWeight="600" letterSpacing="3" style={{ fontFamily: 'var(--font-ui)' }}>
        {overline}
      </text>
      {lines.map((line, i) => (
        <text key={i} x="36" y={104 + i * 62} fill={color} fontSize="70" style={{ fontFamily: 'var(--font-display)' }}>
          {line}
        </text>
      ))}
    </g>
  );
}

/** A small Pahari house: lime-washed or stone wall, slate gable roof, door, optional lit window */
export function TinyHouse({
  x,
  y,
  wall = '#F1ECE2',
  roof = '#5B6970',
  lit,
  scale = 1,
}: {
  x: number;
  y: number;
  wall?: string;
  roof?: string;
  lit?: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {lit ? <circle cx="0" cy="4" r="16" fill={lit} opacity="0.22" /> : null}
      <rect x="-7" y="0" width="14" height="9" fill={wall} />
      <path d="M-9.5 0.5 L0 -6 L9.5 0.5 Z" fill={roof} />
      <rect x="-2" y="3.5" width="4" height="5" fill={lit ?? '#3A3A3A'} />
    </g>
  );
}
