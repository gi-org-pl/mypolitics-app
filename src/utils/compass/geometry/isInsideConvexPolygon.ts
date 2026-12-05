import type { PlanePoint } from "@/types/compass";

const TOLERANCE = 1e-12;

// Whether a point lies in a convex polygon or on its edge, whichever way
// round the polygon's points go: the point is on the same side of every edge.
// Fewer than 3 points enclose nothing.
export const isInsideConvexPolygon = (
  polygon: readonly PlanePoint[],
  point: PlanePoint,
): boolean => {
  if (polygon.length < 3) return false;

  let hasLeft = false;
  let hasRight = false;

  polygon.forEach((corner, index) => {
    const next = polygon[(index + 1) % polygon.length];
    const cross =
      (next.x - corner.x) * (point.y - corner.y) -
      (next.y - corner.y) * (point.x - corner.x);

    if (cross > TOLERANCE) hasLeft = true;
    if (cross < -TOLERANCE) hasRight = true;
  });

  return !(hasLeft && hasRight);
};
