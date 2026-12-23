import { useLingui } from "@lingui/react/macro";

import type { RankedEntry } from "@/components/results/RankedRow/RankedRow.types";
import type { CompassSideMember } from "@/types/results";

import { getInfluences } from "./getInfluences";

// The rows of a side's dialog: each orientation with the taker's own score
// in it as the bar, as every orientation bar of the results shows it, and
// its influence on the axis - its pull - as the tag. The tags add up to the
// rounded total, what the listed orientations brought to the side. A row
// without a pull has no tag.
export const useSideRows = (
  members: CompassSideMember[],
  total: number,
): RankedEntry[] => {
  const { t } = useLingui();
  const influences = getInfluences(members, total);

  return members.map(({ orientation, value }, index) => {
    const influence = influences[index];

    return {
      orientation,
      value,
      ...(influence === undefined
        ? {}
        : { badge: { text: t`Wpływ na oś: ${influence}%` } }),
    };
  });
};
