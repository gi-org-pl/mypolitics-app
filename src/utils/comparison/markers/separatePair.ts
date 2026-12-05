import type { PixelBox, PixelPoint } from "@/types/comparison";

import { movePointAlong } from "./movePointAlong";

// Two markers of a map pushed apart along the line between them until they
// are `minDistance` apart, each by half of what is missing; identical points
// are pushed apart horizontally, the first to the left. When the box stops
// one of them, the other covers the rest. Markers far enough apart are
// returned as they are.
export const separatePair = (
  first: PixelPoint,
  second: PixelPoint,
  minDistance: number,
  bounds?: PixelBox,
): [PixelPoint, PixelPoint] => {
  const dx = second.x - first.x;
  const dy = second.y - first.y;
  const distance = Math.hypot(dx, dy);

  if (distance >= minDistance) return [first, second];

  const towardsSecond =
    distance > 0 ? { x: dx / distance, y: dy / distance } : { x: 1, y: 0 };
  const awayFromSecond = { x: -towardsSecond.x, y: -towardsSecond.y };
  const half = (minDistance - distance) / 2;

  const [movedFirst, firstLeft] = movePointAlong(
    first,
    awayFromSecond,
    half,
    bounds,
  );
  const [movedSecond, secondLeft] = movePointAlong(
    second,
    towardsSecond,
    half + firstLeft,
    bounds,
  );

  if (secondLeft <= 0) return [movedFirst, movedSecond];

  return [
    movePointAlong(movedFirst, awayFromSecond, secondLeft, bounds)[0],
    movedSecond,
  ];
};
