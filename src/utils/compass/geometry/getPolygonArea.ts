import type { PlanePoint } from "@/types/compass";

// The area a polygon encloses (shoelace formula), whichever way round its
// points go. Fewer than 3 points enclose nothing.
export const getPolygonArea = (polygon: readonly PlanePoint[]): number => {
  if (polygon.length < 3) return 0;

  const doubled = polygon.reduce((sum, point, index) => {
    const next = polygon[(index + 1) % polygon.length];

    return sum + point.x * next.y - next.x * point.y;
  }, 0);

  return Math.abs(doubled) / 2;
};
