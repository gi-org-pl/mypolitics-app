import type { CompassMapQuadrants } from "@/components/shared/CompassMap/CompassMap.types";
import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";
import type { ResolvedModule } from "@/types/results";

// The colours of the map's illustration: the corners of the quiz's compass,
// and the default compass colours where the quiz sets none.
export const getLearnMapQuadrants = (
  module?: Extract<ResolvedModule, { type: "nolan_chart" }>,
): CompassMapQuadrants => ({
  topLeft: {
    color: module?.colors.topLeft ?? DEFAULT_COMPASS_QUADRANTS.topLeft.color,
  },
  topRight: {
    color: module?.colors.topRight ?? DEFAULT_COMPASS_QUADRANTS.topRight.color,
  },
  bottomLeft: {
    color:
      module?.colors.bottomLeft ?? DEFAULT_COMPASS_QUADRANTS.bottomLeft.color,
  },
  bottomRight: {
    color:
      module?.colors.bottomRight ?? DEFAULT_COMPASS_QUADRANTS.bottomRight.color,
  },
});
