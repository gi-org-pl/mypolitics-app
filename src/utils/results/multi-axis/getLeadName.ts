import type { AxisPair } from "@/components/results/MultiAxisChart/MultiAxisChart.types";
import type { AxisScale } from "@/types/axis";
import { getShownAxisLead } from "@/utils/results/getShownAxisLead";
import { toSingleLine } from "@/utils/text/toSingleLine";

// The orientation that leads by the numbers the bar of the axis shows.
export const getLeadName = (axis: AxisPair, scale?: AxisScale): string => {
  const lead = getShownAxisLead(axis.start?.value, axis.end?.value, scale);

  return lead === null ? "" : toSingleLine(axis[lead]?.orientation?.name);
};
