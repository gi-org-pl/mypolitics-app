import type { CompassPlanePoint } from "@/types/results";

import {
  AT_DOT_DISTANCE,
  DOT_GAP,
  JUNCTION_GAP,
} from "../ContributionsMap.constants";

// How far before its end an arrow's head stops, in percentages of the map's
// side: before the dot when the arrow ends at it, a little before the next
// arrow's start when another follows, and not at all otherwise.
export const getArrowGap = (
  to: CompassPlanePoint,
  dot: CompassPlanePoint,
  isLast: boolean,
): number => {
  if (Math.hypot(to.x - dot.x, to.y - dot.y) < AT_DOT_DISTANCE) {
    return DOT_GAP;
  }

  return isLast ? 0 : JUNCTION_GAP;
};
