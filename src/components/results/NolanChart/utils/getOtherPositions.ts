import type { CompassMapOther } from "@/components/shared/CompassMap/CompassMap.types";
import { getNolanPosition } from "@/utils/results/getNolanPosition";

import type { NolanComparison } from "../NolanChart.types";

// Every other of a group on the map: who they are, their point and their
// uncertainty region, for each one with a position. Nothing without a
// group.
export const getOtherPositions = (
  comparisons?: readonly NolanComparison[],
): CompassMapOther[] | undefined =>
  comparisons?.flatMap(({ orientation, horizontal, vertical, region }) => {
    const position = getNolanPosition(horizontal, vertical);

    return position
      ? [{ orientation, position, ...(region ? { region } : {}) }]
      : [];
  });
