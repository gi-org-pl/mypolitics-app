import type { CompassSideMember } from "@/types/results";

import type { NolanPole } from "../../../../NolanChart.types";

// The orientations a side's dialog lists, the one that pulled the taker
// furthest first; equal pulls keep the order the quiz lists them in. A pole
// that does not know its side's orientations stands for its entry's
// orientation alone, whose pull is the whole value of the side.
export const getSideMembers = ({
  entry,
  members,
}: NolanPole): CompassSideMember[] =>
  members
    ? [...members].sort((a, b) => (b.pull ?? 0) - (a.pull ?? 0))
    : [
        {
          orientation: entry.orientation,
          value: entry.value,
          pull: entry.value,
        },
      ];
