/**
 * Layered Himalayan ridgeline divider — three ranges in receding haze,
 * the way ridges stack when seen from a viewpoint at dusk.
 */
export default function Ridgeline() {
  return (
    <div className="ridgeline" aria-hidden="true">
      <svg viewBox="0 0 1200 110" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        {/* Farthest range — faintest */}
        <path
          d="M0,72 L60,58 L130,68 L210,44 L290,62 L370,38 L450,56 L540,30 L620,52 L700,40 L790,58 L880,36 L960,54 L1050,42 L1130,60 L1200,48 L1200,110 L0,110 Z"
          fill="var(--slate)"
          opacity="0.10"
        />
        {/* Middle range */}
        <path
          d="M0,86 L80,70 L150,82 L240,58 L330,78 L420,54 L500,74 L590,48 L680,70 L770,56 L860,76 L950,52 L1040,72 L1120,62 L1200,74 L1200,110 L0,110 Z"
          fill="var(--slate)"
          opacity="0.18"
        />
        {/* Nearest range — strongest */}
        <path
          d="M0,98 L70,88 L160,96 L250,76 L340,92 L430,72 L520,90 L610,68 L700,88 L800,74 L890,92 L980,72 L1070,90 L1150,80 L1200,88 L1200,110 L0,110 Z"
          fill="var(--slate)"
          opacity="0.28"
        />
      </svg>
    </div>
  );
}
