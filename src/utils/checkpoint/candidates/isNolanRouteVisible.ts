import { NOLAN_PATH_MIN_REACH } from "@/constants/checkpoint";
import type { CompassPoint } from "@/types/checkpoint";

// Whether the route a path card would draw comes out from under the dot: some
// point of it lies at least the minimum reach away from the last one, where
// the dot stands. An empty route shows nothing.
export const isNolanRouteVisible = (
  trail: readonly CompassPoint[],
): boolean => {
  const current = trail.at(-1);

  return (
    current !== undefined &&
    trail.some(
      ({ x, y }) =>
        Math.hypot(x - current.x, y - current.y) >= NOLAN_PATH_MIN_REACH,
    )
  );
};
