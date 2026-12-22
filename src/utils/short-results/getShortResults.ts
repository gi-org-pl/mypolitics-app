import type { ResolvedResult } from "@/types/results";
import type { ShortResults } from "@/types/short-results";

import { getShortResultsAxes } from "./getShortResultsAxes";
import { getShortResultsIdentity } from "./getShortResultsIdentity";
import { getShortResultsMatches } from "./getShortResultsMatches";
import { getShortResultsPosition } from "./getShortResultsPosition";
import { getShortResultsTraits } from "./getShortResultsTraits";

// The short results card of a result: the slots of the card filled from the
// modules the quiz already draws on the full result. Nothing is configured
// for the card alone.
export const getShortResults = ({
  leader,
  header,
  modules,
}: ResolvedResult): ShortResults => {
  const position = getShortResultsPosition(modules);

  return {
    identity: getShortResultsIdentity({ header, modules }),
    position,
    axes: getShortResultsAxes(modules, position),
    matches: getShortResultsMatches(modules, leader),
    traits: getShortResultsTraits(modules),
  };
};
