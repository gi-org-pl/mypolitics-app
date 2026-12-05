import { PIXEL_EPSILON } from "@/constants/comparison";
import type { PixelBox, PixelPoint } from "@/types/comparison";

import { pushPairApart } from "./pushPairApart";

// Two markers of a map pushed apart along the line between them until they
// are `minDistance` apart, each by half of what is missing; identical points
// are pushed apart horizontally, the first to the left. When the box stops
// both of them on that line, they are pushed apart across it - the first up -
// by what is still missing. Markers far enough apart are returned as they are.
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

  const along =
    distance > 0 ? { x: dx / distance, y: dy / distance } : { x: 1, y: 0 };
  const [movedFirst, movedSecond] = pushPairApart(
    first,
    second,
    along,
    minDistance - distance,
    bounds,
  );
  const reached = Math.hypot(
    movedSecond.x - movedFirst.x,
    movedSecond.y - movedFirst.y,
  );

  if (reached >= minDistance - PIXEL_EPSILON) return [movedFirst, movedSecond];

  return pushPairApart(
    movedFirst,
    movedSecond,
    { x: -along.y, y: along.x },
    Math.sqrt(minDistance ** 2 - reached ** 2),
    bounds,
  );
};
