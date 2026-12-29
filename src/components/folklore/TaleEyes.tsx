/**
 * A pair of eyes in the dark: ember almonds with slit pupils, slanted down
 * toward each other. They smoulder and, now and then, blink (the CSS does
 * that, and stops when the reader asks for less motion). Drawn centred on
 * (x, y); `w` is half the width of one eye. `open` below 1 draws them
 * lidded, half shut.
 */
export function Eyes({
  x,
  y,
  w,
  opacity = 1,
  open = 1,
  delay = 0,
  blink = true,
  uid = 'e',
}: {
  x: number;
  y: number;
  w: number;
  opacity?: number;
  open?: number;
  /** Seconds, so the eyes on a page don't all blink together */
  delay?: number;
  blink?: boolean;
  /** Keeps the glow's gradient id unique on the page */
  uid?: string;
}) {
  const glowId = `tale-glow-${uid}-${Math.round(x)}-${Math.round(y)}-${Math.round(w * 10)}`;
  const gap = w * 1.42;
  const almond = (k: number) =>
    `M${(-w * k).toFixed(2)} ${(-w * 0.16 * k).toFixed(2)} Q${(-w * 0.1 * k).toFixed(2)} ${(-w * 0.74 * k).toFixed(2)} ${(w * k).toFixed(2)} ${(w * 0.12 * k).toFixed(2)} Q${(w * 0.06 * k).toFixed(2)} ${(w * 0.5 * k).toFixed(2)} ${(-w * k).toFixed(2)} ${(-w * 0.16 * k).toFixed(2)} Z`;
  const eye = (
    <>
      <path d={almond(1)} fill="#E9892E" />
      <path d={almond(0.74)} fill="#F8C65C" />
      <path d={almond(0.42)} fill="#FFE9A8" />
      <ellipse cx={(w * 0.04).toFixed(2)} cy={(-w * 0.06).toFixed(2)} rx={(w * 0.11).toFixed(2)} ry={(w * 0.36).toFixed(2)} fill="#2A0904" />
    </>
  );
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <g transform={open < 1 ? `scale(1 ${open})` : undefined}>
        <g className={blink ? 'tale-eyes' : undefined} style={blink ? { animationDelay: `${delay}s` } : undefined}>
          <defs>
            <radialGradient id={glowId}>
              <stop offset="0" stopColor="#F39A42" stopOpacity="0.55" />
              <stop offset="0.45" stopColor="#E0662A" stopOpacity="0.22" />
              <stop offset="1" stopColor="#E0662A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse className="tale-eyes-glow" cx="0" cy="0" rx={(w * 4.2).toFixed(1)} ry={(w * 2.2).toFixed(1)} fill={`url(#${glowId})`} style={{ animationDelay: `${delay / 2}s` }} />
          <g transform={`translate(${(-gap).toFixed(2)} 0)`}>{eye}</g>
          <g transform={`translate(${gap.toFixed(2)} 0) scale(-1 1)`}>{eye}</g>
        </g>
      </g>
    </g>
  );
}

/** A small loose pair, for the dark margins around a chapter */
export function LurkingEyes({ delay = 0 }: { delay?: number }) {
  return (
    <svg viewBox="-46 -24 92 48" aria-hidden="true">
      <Eyes x={0} y={0} w={10} delay={delay} uid="lurk" />
    </svg>
  );
}
