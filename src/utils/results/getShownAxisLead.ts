import type { AxisScale } from "@/types/axis";
import { getAxisShares } from "@/utils/axis/getAxisShares";

import { type AxisLead, getAxisLead } from "./getAxisLead";

// The side with the higher of the two numbers an axis shows. In proportion
// those are the parts of the bar, which can be equal where the percents of
// the sides are not, and the other way round.
export const getShownAxisLead = (
  start?: number,
  end?: number,
  scale?: AxisScale,
): AxisLead => {
  const shares = getAxisShares(start, end, scale);

  return shares
    ? getAxisLead(shares.start.displayValue, shares.end.displayValue)
    : getAxisLead(start, end);
};
