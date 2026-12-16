import type { ScoreTotal } from "@/types/checkpoint";
import { getSideValue } from "@/utils/running-state/scores/getSideValue";

// How close the taker's result is to an orientation, as a whole percent: the
// value the ranking of the result gives it (its points out of the most it
// could get), so that a comparison with an orientation shows the number the
// result's modules show for it. Absent when the quiz gave it nothing to
// score.
export const getOrientationMatch = (
  scores: Readonly<Record<string, ScoreTotal>>,
  orientationId: string,
): number | undefined => {
  const value = getSideValue(scores, [orientationId]);

  return value === undefined ? undefined : Math.round(value);
};
