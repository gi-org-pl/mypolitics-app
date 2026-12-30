import type { AxisComparisonEntry } from "@/types/axis";
import { isNumber } from "@/utils/number/isNumber";

import type { AxisComparison, AxisPair } from "../MultiAxisChart.types";

export const getAxisComparison = (
  axis: AxisPair,
  comparison?: AxisComparison,
): AxisComparisonEntry | undefined => {
  const values = comparison?.values?.[axis.id];

  return comparison?.orientation && isNumber(values?.value)
    ? { orientation: comparison.orientation, ...values }
    : undefined;
};
