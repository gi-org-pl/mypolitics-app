import type { NolanAxis } from "@/components/results/NolanChart/NolanChart.types";
import { getAxisValues } from "@/utils/results/compass/getAxisValues";

import { moveValues } from "@/utils/results/compass/moveValues";

// The axis of the person's module with its point moved to `coordinate`.
export const moveAxis = (axis: NolanAxis, coordinate: number): NolanAxis => {
  const { start, end } = moveValues(getAxisValues(axis), coordinate);

  return {
    ...axis,
    start: { ...axis.start, entry: { ...axis.start.entry, value: start } },
    end: { ...axis.end, entry: { ...axis.end.entry, value: end } },
  };
};
