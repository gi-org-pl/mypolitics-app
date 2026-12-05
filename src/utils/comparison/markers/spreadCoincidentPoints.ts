import type { PixelPoint } from "@/types/comparison";

// The points with every group of identical ones spread evenly on a circle
// around their point, `minDistance` apart: two go apart horizontally, the
// first to the left; more go round from the left, clockwise on the screen.
// Pushing identical points apart pair by pair would line them all up on one
// line, which a small map cannot hold. Other points stay where they are.
export const spreadCoincidentPoints = (
  points: readonly PixelPoint[],
  minDistance: number,
): PixelPoint[] => {
  const groups = new Map<string, number[]>();

  points.forEach(({ x, y }, index) => {
    const key = `${x},${y}`;

    groups.set(key, [...(groups.get(key) ?? []), index]);
  });

  const spread = [...points];

  for (const indexes of groups.values()) {
    if (indexes.length < 2) continue;

    const radius = minDistance / (2 * Math.sin(Math.PI / indexes.length));

    indexes.forEach((index, place) => {
      const angle = Math.PI + (2 * Math.PI * place) / indexes.length;

      spread[index] = {
        x: points[index].x + radius * Math.cos(angle),
        y: points[index].y + radius * Math.sin(angle),
      };
    });
  }

  return spread;
};
