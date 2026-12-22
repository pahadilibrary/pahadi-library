/**
 * The play button as a seal stamped on a cover: a cream rim like the wool
 * mat, a disc in the cover's own colour, a perforated inner ring like a
 * postage stamp, and the play (or pause) mark.
 */
export default function PlaySeal({
  color,
  ink = '#F7F5F0',
  playing = false,
}: {
  color: string;
  ink?: string;
  playing?: boolean;
}) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="hf-seal-svg">
      <circle cx="50" cy="50" r="49" fill="#F7F5F0" />
      <circle cx="50" cy="50" r="48.5" fill="none" stroke="rgba(30,34,38,0.16)" strokeWidth="1" />
      <circle cx="50" cy="50" r="43" fill={color} />
      <circle cx="50" cy="50" r="36.5" fill="none" stroke={ink} strokeOpacity="0.42" strokeWidth="1.4" strokeDasharray="1.6 3.1" />
      {playing ? (
        <g fill={ink}>
          <rect x="36.5" y="34" width="9.5" height="32" rx="2.2" />
          <rect x="54" y="34" width="9.5" height="32" rx="2.2" />
        </g>
      ) : (
        <path d="M41.5 34 L66 50 L41.5 66 Z" fill={ink} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      )}
    </svg>
  );
}
