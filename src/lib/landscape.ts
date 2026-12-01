/**
 * Small, deterministic helpers for drawing Himalayan landscapes in SVG.
 * The same input always draws the same picture, on the server and in the browser.
 */

export type Pt = [number, number];

/** Repeatable pseudo-random numbers from a seed */
export function seeded(seed: number) {
  let s = Math.abs(Math.floor(seed)) % 233280 || 1;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** A stable number for a piece of text (FNV-1a) */
export function hashString(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Walk a polyline, adding small wobble between control points */
export function ridge(points: Pt[], step: number, wobble: number, seed: number): Pt[] {
  const r = seeded(seed);
  const out: Pt[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const n = Math.max(1, Math.round((x2 - x1) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      out.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + (k === 0 ? 0 : (r() - 0.5) * wobble)]);
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

/** Close a ridge line down to the bottom edge as a filled shape */
export function fillDown(pts: Pt[], bottom: number): string {
  const line = pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L');
  return `M${pts[0][0]} ${bottom} L${line} L${pts[pts.length - 1][0]} ${bottom} Z`;
}

export function polygon(pts: Pt[]): string {
  return `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;
}

/** Height of a ridge line at x */
export function yAt(pts: Pt[], x: number): number {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    if (x >= x1 && x <= x2) return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1 || 1);
  }
  return pts[pts.length - 1][1];
}

/** Deodar spires along a ridge line */
export function trees(line: Pt[], from: number, to: number, gap: number, minH: number, maxH: number, seed: number): string {
  const r = seeded(seed);
  let d = '';
  for (let x = from; x < to; x += gap * (0.6 + r() * 0.8)) {
    const h = minH + r() * (maxH - minH);
    const w = h * 0.32;
    const y = yAt(line, x) + 1.5;
    d += `M${(x - w).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + w).toFixed(1)} ${y.toFixed(1)} Z `;
  }
  return d;
}

/**
 * Snow cap and shadowed facet for a peak at apex A between valleys L and R
 * (all three on a straight-segment ridge line).
 */
export function peakDetail(A: Pt, L: Pt, R: Pt, snowDepth = 0.42) {
  const le: Pt = [A[0] + (L[0] - A[0]) * snowDepth, A[1] + (L[1] - A[1]) * snowDepth];
  const re: Pt = [A[0] + (R[0] - A[0]) * snowDepth, A[1] + (R[1] - A[1]) * snowDepth];
  const drop = Math.max(3, (le[1] - A[1]) * 0.18);
  const zig = [0.2, 0.4, 0.6, 0.8].map((t, k): Pt => [
    re[0] + (le[0] - re[0]) * t,
    re[1] + (le[1] - re[1]) * t + [1, -0.2, 1.3, 0.3][k] * drop,
  ]);
  const mid: Pt = [A[0] + 1, (le[1] + re[1]) / 2 + drop];
  return {
    cap: polygon([A, re, ...zig, le]),
    capShade: polygon([A, re, zig[0], zig[1], mid]),
    face: polygon([A, R, [A[0] + (R[0] - A[0]) * 0.28, Math.max(L[1], R[1]) + 34]]),
  };
}
