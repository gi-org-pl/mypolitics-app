import type { ResolvedAxis } from "@/types/results";
import type { ShortResultsAxis } from "@/types/short-results";
import { getAxisLead } from "@/utils/results/getAxisLead";

// An axis between two orientations as a bar of the card.
export const toShortResultsAxis = (
  { id, start, end }: ResolvedAxis,
  marker: number | false,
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
  };
};
