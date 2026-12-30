import type { AxisScale } from "@/types/axis";
import type { ResultEntry } from "@/types/results";
import { getAxisShares } from "@/utils/axis/getAxisShares";

import { describeEntry } from "./describeEntry";

// The sides of a bar in words, each with the number the bar writes for it.
export const describeAxis = (
  start: ResultEntry,
  end?: ResultEntry,
  scale?: AxisScale,
): string => {
  if (!end) return describeEntry(start);

  const shares = getAxisShares(start.value, end.value, scale);

  return [
    { ...start, value: shares?.start.displayValue ?? start.value },
    { ...end, value: shares?.end.displayValue ?? end.value },
  ]
    .map(describeEntry)
    .filter((part) => part !== "")
    .join(", ");
};
