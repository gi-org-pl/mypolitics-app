import { useLingui } from "@lingui/react/macro";

import type { RankedEntry } from "@/components/results/RankedRow/RankedRow.types";
import type { CompassSideMember } from "@/types/results";

// The rows of a side's dialog: each orientation with the taker's own score
// in it as the bar, as every orientation bar of the results shows it, and
// its influence on the axis - its pull - as the tag. The tags of a side add
// up to the value of the side's bar on the card. A row without a pull has
// no tag.
export const useSideRows = (members: CompassSideMember[]): RankedEntry[] => {
  const { t } = useLingui();

  return members.map(({ orientation, value, pull }) => {
    const influence = pull === undefined ? undefined : Math.round(pull);

    return {
      orientation,
      value,
      ...(influence === undefined
        ? {}
        : { badge: { text: t`Wpływ na oś: ${influence}%` } }),
    };
  });
};
