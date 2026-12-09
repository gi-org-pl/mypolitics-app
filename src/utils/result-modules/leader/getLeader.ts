import type { ResolvedHeader, ResultEntry } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";
import { getMatchBand, type MatchBand } from "@/utils/results/getMatchBand";

const NO_MATCH: MatchBand = "none";
const NAMED_LOW_MATCH = "named";

// The leader of a result: the orientation the header names, with its value.
// The header names it from a partial match up, and below that when its record
// says to name it all the same - as the identity quiz's header does, whose
// parties are the ones linked to the identity it names, as on the old site.
// A header that shows no match has no leader, and nothing is linked to it.
export const getLeader = (
  header?: Partial<ResolvedHeader>,
): ResultEntry | undefined => {
  const { orientation, confidence, lowMatch } = header ?? {};

  if (!orientation || !isNumber(confidence)) return undefined;

  return getMatchBand(confidence) !== NO_MATCH || lowMatch === NAMED_LOW_MATCH
    ? { orientation, value: confidence }
    : undefined;
};
