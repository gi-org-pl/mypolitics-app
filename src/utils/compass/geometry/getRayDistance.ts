import type { PlanePoint } from "@/types/compass";

const TOLERANCE = 1e-12;

// How far from the origin a ray at the angle given (radians, counter-clockwise
// from the positive x axis) leaves a polygon: the farthest point where it
// crosses an edge. For a convex polygon with the origin inside, that is the
// radius of the polygon in that direction. 0 when the ray crosses no edge.
export const getRayDistance = (
  polygon: readonly PlanePoint[],
  origin: PlanePoint,
  angle: number,
): number => {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  let distance = 0;

  polygon.forEach((corner, index) => {
    const next = polygon[(index + 1) % polygon.length];
    const ex = next.x - corner.x;
    const ey = next.y - corner.y;
    const denominator = dx * ey - dy * ex;

    if (Math.abs(denominator) < TOLERANCE) return;

    const ox = corner.x - origin.x;
    const oy = corner.y - origin.y;
    const along = (ox * ey - oy * ex) / denominator;
    const onEdge = (ox * dy - oy * dx) / denominator;

    if (along > 0 && onEdge >= -TOLERANCE && onEdge <= 1 + TOLERANCE) {
      distance = Math.max(distance, along);
    }
  });

  return distance;
};
