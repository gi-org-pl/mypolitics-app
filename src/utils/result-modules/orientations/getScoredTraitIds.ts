import { MAX_AXIS_VALUE } from "@/constants/axis";
import type { ScoreTotal } from "@/types/checkpoint";
import { getSideValue } from "@/utils/running-state/scores/getSideValue";

// The traits of a result that came without its answers, read from its scores:
// a trait has all its points exactly when each of its questions gave it all
// it could. Nothing when the scores cannot tell - none of the traits is
// earned and at least one has no score.
export const getScoredTraitIds = (
  traitIds: readonly string[],
  scores: Readonly<Record<string, ScoreTotal>>,
): string[] | undefined => {
  const earnedIds = traitIds.filter(
    (id) => getSideValue(scores, [id]) === MAX_AXIS_VALUE,
  );
  const isEachScored = traitIds.every((id) => Object.hasOwn(scores, id));

  return earnedIds.length > 0 || isEachScored ? earnedIds : undefined;
};
