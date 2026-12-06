import type { AxisEntry } from "@/types/axis";
import type { RankedComparison } from "@/types/results";

import { getComparisonEntry } from "./getComparisonEntry";

// Every other of a group with their value for one orientation, in the order
// of the group. Someone without a value for it is left out. No group gives
// nothing, so that the single comparison is drawn instead.
export const getGroupEntries = (
  comparisons?: readonly RankedComparison[],
  orientationId?: string,
): AxisEntry[] | undefined =>
  comparisons?.flatMap((comparison) => {
    const entry = getComparisonEntry(comparison, orientationId);

    return entry ? [entry] : [];
  });
