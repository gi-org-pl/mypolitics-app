import type { PixelBox, PixelPoint } from "@/types/comparison";

import { clampPoint } from "./clampPoint";

// A point moved by a distance along a direction of length 1, kept inside the
// box, with how much of the distance the box did not let it cover.
export const movePointAlong = (
  point: PixelPoint,
  direction: PixelPoint,
  distance: number,
  bounds?: PixelBox,
): [PixelPoint, number] => {
  const moved = clampPoint(
    {
      x: point.x + direction.x * distance,
      y: point.y + direction.y * distance,
    },
    bounds,
  );
  const covered =
    (moved.x - point.x) * direction.x + (moved.y - point.y) * direction.y;

  return [moved, distance - covered];
};
