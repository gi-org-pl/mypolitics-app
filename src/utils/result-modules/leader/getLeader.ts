import type { ResolvedHeader, ResultEntry } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";
import { isNamedMatch } from "@/utils/results/isNamedMatch";

// The leader of a result: the orientation the header names, with its value,
// as long as it has a match of its own: with nothing scored (a result with no
// answer) nobody leads, also under a header that names a leader at any match -
// as the identity quiz's does, whose parties are the ones linked to the
// identity it names, as on the old site. A header that shows no match has no
// leader, and nothing is linked to it.
export const getLeader = (
  header?: Partial<ResolvedHeader>,
): ResultEntry | undefined => {
  const { orientation, confidence, lowMatch } = header ?? {};

  if (!orientation || !isNumber(confidence)) return undefined;

  return confidence > 0 && isNamedMatch(confidence, lowMatch)
    ? { orientation, value: confidence }
    : undefined;
};
