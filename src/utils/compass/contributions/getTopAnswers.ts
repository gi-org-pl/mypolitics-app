import { TOP_ANSWERS_COUNT } from "@/constants/results";
import type { ContributionStep, TopAnswers } from "@/types/results";

const TOLERANCE = 1e-12;

// The answers that moved the taker most along one axis, from the path of
// contributions (`getContributionPath`): the steps with the largest move on
// that axis, whichever way, at most `count`; of two that moved it as much,
// the earlier in the quiz comes first. Steps that did not move the axis - a
// skip, a question of the other axis - are never listed. `tiedCount` is how
// many further steps moved it exactly as much as the last one listed.
export const getTopAnswers = (
  path: readonly ContributionStep[],
  axis: "horizontal" | "vertical",
  count = TOP_ANSWERS_COUNT,
): TopAnswers => {
  const sizeOf = (step: ContributionStep): number =>
    Math.abs(axis === "horizontal" ? step.move.x : step.move.y);
  const ranked = path
    .filter((step) => step.questionNumber > 0 && sizeOf(step) > TOLERANCE)
    .sort((first, second) => {
      const difference = sizeOf(second) - sizeOf(first);

      // Moves equal but for rounding noise keep the order of the quiz, as
      // they count as equal for `tiedCount` too.
      return Math.abs(difference) < TOLERANCE
        ? first.questionNumber - second.questionNumber
        : difference;
    });
  const steps = ranked.slice(0, count);
  const last = steps[steps.length - 1];
  const tiedCount = last
    ? ranked
        .slice(count)
        .filter((step) => Math.abs(sizeOf(step) - sizeOf(last)) < TOLERANCE)
        .length
    : 0;

  return { steps, tiedCount };
};
