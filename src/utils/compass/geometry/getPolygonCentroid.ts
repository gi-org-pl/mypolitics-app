import type { PlanePoint } from "@/types/compass";

// The centre of the area a polygon encloses. A polygon that encloses no area
// (fewer than 3 points, or all on one line) has the mean of its points as its
// centre, and no points at all have none.
export const getPolygonCentroid = (
  polygon: readonly PlanePoint[],
): PlanePoint | null => {
  if (polygon.length === 0) return null;

  let doubledArea = 0;
  let x = 0;
  let y = 0;

  polygon.forEach((point, index) => {
    const next = polygon[(index + 1) % polygon.length];
    const cross = point.x * next.y - next.x * point.y;

    doubledArea += cross;
    x += (point.x + next.x) * cross;
    y += (point.y + next.y) * cross;
  });

  if (Math.abs(doubledArea) < Number.EPSILON) {
    return {
      x: polygon.reduce((sum, point) => sum + point.x, 0) / polygon.length,
      y: polygon.reduce((sum, point) => sum + point.y, 0) / polygon.length,
    };
  }

  return { x: x / (3 * doubledArea), y: y / (3 * doubledArea) };
};
