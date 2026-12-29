import type {
  CompassPlanePoint,
  CompassZoomWindow,
  ResolvedNolanContributions,
} from "@/types/results";

import { getZoomWindow } from "./getZoomWindow";

// The part of the map that holds the way to a result whichever of its
// categories are left out of it, so the map stays still while they come and
// go: along each axis nothing lies beyond the sum of all the moves one way
// or the other, counted from the start or back from the end. The region of
// the result is in it too.
export const getPathWindow = (
  { arrows, position }: Pick<ResolvedNolanContributions, "arrows" | "position">,
  region: readonly CompassPlanePoint[] = [],
): CompassZoomWindow => {
  const sum = (limit: (value: number) => number): CompassPlanePoint =>
    arrows.reduce<CompassPlanePoint>(
      (total, { from, to }) => ({
        x: total.x + limit(to.x - from.x),
        y: total.y + limit(to.y - from.y),
      }),
      { x: 0, y: 0 },
    );
  const least = sum((value) => Math.min(value, 0));
  const most = sum((value) => Math.max(value, 0));

  return getZoomWindow([
    { x: 0, y: 0 },
    position,
    least,
    most,
    { x: position.x - least.x, y: position.y - least.y },
    { x: position.x - most.x, y: position.y - most.y },
    ...region,
  ]);
};
