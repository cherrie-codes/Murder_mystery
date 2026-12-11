export interface Point2D {
  x: number;
  y: number;
}

/**
 * Computes a quadratic Bezier control point that simulates gravity sag
 * proportional to horizontal/Euclidean distance between two pinned endpoints.
 */
export function getSaggingControlPoint(start: Point2D, end: Point2D): Point2D {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const dist = Math.hypot(dx, dy);

  // Real thread sags more when spanning horizontal distance and slightly less on pure verticals
  const horizontalFactor = Math.abs(dx) / Math.max(dist, 1);
  const sag = Math.min(110, Math.max(18, dist * (0.14 + 0.1 * horizontalFactor)));

  return {
    x: (start.x + end.x) * 0.5,
    y: (start.y + end.y) * 0.5 + sag,
  };
}

/**
 * Returns an SVG quadratic Bezier path string between two pin points.
 */
export function buildSaggingStringPath(start: Point2D, end: Point2D): string {
  const ctrl = getSaggingControlPoint(start, end);
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} Q ${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

/**
 * Evaluates the exact midpoint (t = 0.5) on the quadratic Bezier curve
 * for placing interactive knots, badges, or sever controls.
 */
export function getSaggingMidpoint(start: Point2D, end: Point2D): Point2D {
  const ctrl = getSaggingControlPoint(start, end);
  // B(0.5) = 0.25*P0 + 0.5*P1 + 0.25*P2
  return {
    x: 0.25 * start.x + 0.5 * ctrl.x + 0.25 * end.x,
    y: 0.25 * start.y + 0.5 * ctrl.y + 0.25 * end.y,
  };
}
