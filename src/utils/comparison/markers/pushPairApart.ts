import type { PixelBox, PixelPoint } from "@/types/comparison";

import { movePointAlong } from "./movePointAlong";

// Two points pushed apart along a direction of length 1 by `distance` in all:
// the first against the direction, the second along it, each by half. When
// the box stops one of them, the other covers the rest.
export const pushPairApart = (
  first: PixelPoint,
  second: PixelPoint,
  direction: PixelPoint,
  distance: number,
  bounds?: PixelBox,
): [PixelPoint, PixelPoint] => {
  const away = { x: -direction.x, y: -direction.y };
  const [movedFirst, firstLeft] = movePointAlong(
    first,
    away,
    distance / 2,
    bounds,
  );
  const [movedSecond, secondLeft] = movePointAlong(
    second,
    direction,
    distance / 2 + firstLeft,
    bounds,
  );

  if (secondLeft <= 0) return [movedFirst, movedSecond];

  return [movePointAlong(movedFirst, away, secondLeft, bounds)[0], movedSecond];
};
