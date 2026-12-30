import type { CompassPlanePoint } from "@/types/results";

import { BADGE_OFFSET } from "../ContributionsMap.constants";

// Where the number of an arrow sits: `BADGE_OFFSET` beside the middle of the
// arrow, square to it, on its right-hand side as the arrow points.
export const getBadgePosition = (
  from: CompassPlanePoint,
  to: CompassPlanePoint,
): CompassPlanePoint => {
  const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;

  return {
    x: (from.x + to.x) / 2 - ((to.y - from.y) / length) * BADGE_OFFSET,
    y: (from.y + to.y) / 2 + ((to.x - from.x) / length) * BADGE_OFFSET,
  };
};
