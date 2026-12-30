import type { ResolvedAxis, ResolvedModuleContent } from "@/types/results";
import type { ShortResultsAxis } from "@/types/short-results";
import { getShownAxisLead } from "@/utils/results/getShownAxisLead";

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
  const lead = getShownAxisLead(start.value, end.value, axisScale);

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
