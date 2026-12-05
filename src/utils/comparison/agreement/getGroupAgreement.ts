import type { PairAgreement } from "@/types/comparison";
import { isNumber } from "@/utils/number/isNumber";

// The agreement of a whole comparison, 0-100: the mean of the scores of its
// pairs, rounded to a whole number. A pair with no score is not counted, and
// there is no agreement when no pair has a score. With two people it is the
// score of their one pair.
export const getGroupAgreement = (
  pairs: readonly PairAgreement[],
): number | undefined => {
  const scores = pairs.map(({ score }) => score).filter(isNumber);

  if (scores.length === 0) return undefined;

  let total = 0;

  for (const score of scores) total += score;

  return Math.round(total / scores.length);
};
