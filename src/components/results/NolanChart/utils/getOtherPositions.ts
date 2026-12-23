import { getNolanPosition } from "@/utils/results/getNolanPosition";

import type { NolanComparison, NolanOther } from "../NolanChart.types";

// Every other of a group on the map: who they are, their point and their
// uncertainty region, for each one with a position. Nothing without a
// group.
export const getOtherPositions = (
  comparisons?: readonly NolanComparison[],
): NolanOther[] | undefined =>
  comparisons?.flatMap(({ orientation, horizontal, vertical, region }) => {
    const position = getNolanPosition(horizontal, vertical);

    return position
      ? [{ orientation, position, ...(region ? { region } : {}) }]
      : [];
  });
