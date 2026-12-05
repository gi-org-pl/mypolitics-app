import type { PlanePoint } from "@/types/compass";

// The part of a convex polygon where `direction · point <= limit`
// (Sutherland-Hodgman against one line). The points keep their order, so the
// result goes round the same way as the polygon. Nothing is left when the
// whole polygon lies beyond the line.
export const clipToHalfPlane = (
  polygon: readonly PlanePoint[],
  direction: PlanePoint,
  limit: number,
): PlanePoint[] => {
  const beyond = (point: PlanePoint): number =>
    direction.x * point.x + direction.y * point.y - limit;
  const clipped: PlanePoint[] = [];

  polygon.forEach((point, index) => {
    const next = polygon[(index + 1) % polygon.length];
    const pointBeyond = beyond(point);
    const nextBeyond = beyond(next);

    if (pointBeyond <= 0) clipped.push(point);

    const crosses =
      (pointBeyond < 0 && nextBeyond > 0) ||
      (pointBeyond > 0 && nextBeyond < 0);

    if (crosses) {
      const share = pointBeyond / (pointBeyond - nextBeyond);

      clipped.push({
        x: point.x + share * (next.x - point.x),
        y: point.y + share * (next.y - point.y),
      });
    }
  });

  return clipped;
};
