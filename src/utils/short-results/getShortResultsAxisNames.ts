import type { ShortResultsAxis } from "@/types/short-results";
import { toSingleLine } from "@/utils/text/toSingleLine";

interface ShortResultsAxisNames {
  name: string; // blank = the name of the lead stands alone
  leadName: string;
  isTied: boolean; // the sides are equal, nobody leads
}

// The two names beside a bar: what it measures and who leads it. Where the
// axis has no name of its own the lead says it all, as in the full result;
// without the name of a lead either, the two sides stand in for it.
export const getShortResultsAxisNames = ({
  name,
  start,
  end,
  lead,
}: Pick<
  ShortResultsAxis,
  "name" | "start" | "end" | "lead"
>): ShortResultsAxisNames => {
  const leadName = toSingleLine(lead?.name);
  const sides = [start, end]
    .map((side) => toSingleLine(side?.orientation.name))
    .filter((sideName) => sideName !== "")
    .join(" / ");

  return {
    name: toSingleLine(name) || (leadName ? "" : sides),
    leadName,
    isTied: lead === null,
  };
};
