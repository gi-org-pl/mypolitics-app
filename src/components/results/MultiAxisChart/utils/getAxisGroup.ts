import type { AxisComparisonEntry } from "@/types/axis";

import type { AxisComparison, AxisPair } from "../MultiAxisChart.types";
import { getAxisComparison } from "./getAxisComparison";

// Every other of a group with a value of this axis, in the order of the
// group. Nothing without a group.
export const getAxisGroup = (
  axis: AxisPair,
  comparisons: readonly AxisComparison[] = [],
): AxisComparisonEntry[] | undefined => {
  if (comparisons.length === 0) return undefined;

  return comparisons.flatMap((comparison) => {
    const entry = getAxisComparison(axis, comparison);

    return entry ? [entry] : [];
  });
};
