import type { ResolvedAxis, ResolvedModuleContent } from "@/types/results";
import type { ShortResultsAxis } from "@/types/short-results";
import { getAxisLead } from "@/utils/results/getAxisLead";

type AxisSettings = Pick<
  Extract<ResolvedModuleContent, { type: "double_axis" }>,
  "marker" | "axisScale"
>;

// An axis between two orientations as a bar of the card, with the settings of
// its module.
export const toShortResultsAxis = (
  { id, start, end }: ResolvedAxis,
  { marker, axisScale }: AxisSettings,
  name?: string,
): ShortResultsAxis => {
  const lead = getAxisLead(start.value, end.value);

  return {
    id,
    name,
    start,
    end,
    lead: lead === null ? null : { start, end }[lead].orientation,
    marker,
    scale: axisScale,
  };
};
