import { useLingui } from "@lingui/react/macro";

import type { RankedEntry } from "@/components/results/RankedRow/RankedRow.types";
import type { CompassSideMember } from "@/types/results";

// The rows of a side's dialog: each orientation with its pull as the bar, so
// that the bars of a side add up to the value of the side's bar on the card.
// Where the side has several orientations, each row also says the taker's
// own score for its orientation, which differs from its pull; with one
// orientation the two are the same number, said once.
export const useSideRows = (members: CompassSideMember[]): RankedEntry[] => {
  const { t } = useLingui();
  const hasSeveral = members.length > 1;

  return members.map(({ orientation, value, pull }) => {
    const score = value === undefined ? undefined : Math.round(value);

    return {
      orientation,
      value: pull,
      ...(hasSeveral && score !== undefined
        ? { badge: { text: t`Twój wynik: ${score}%` } }
        : {}),
    };
  });
};
