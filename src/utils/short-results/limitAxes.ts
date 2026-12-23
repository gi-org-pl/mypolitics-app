import type { ShortResultsAxis } from "@/types/short-results";

const getLeadWidth = ({ start, end }: ShortResultsAxis): number =>
  Math.abs((start.value ?? 0) - (end?.value ?? 0));

// At most `max` axes, in the order of the quiz: where there are more, the
// ones with the widest lead stay, since they say the most about the taker. Of
// equal ones the earlier stays.
export const limitAxes = (
  axes: readonly ShortResultsAxis[],
  max: number,
): ShortResultsAxis[] => {
  const kept = new Set(
    [...axes]
      .sort((first, second) => getLeadWidth(second) - getLeadWidth(first))
      .slice(0, max),
  );

  return axes.filter((axis) => kept.has(axis));
};
