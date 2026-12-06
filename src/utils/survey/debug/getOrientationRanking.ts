import type { RunningScore } from "@/types/checkpoint";
import type { RankedOrientation } from "@/types/debug";
import type { DeclaredGender } from "@/types/orientation";
import type { Survey } from "@/types/survey";
import { toDisplayOrientation } from "@/utils/orientation/toDisplayOrientation";

const NO_SCORE: RunningScore = { points: 0, maximum: 0 };

// Every orientation of the quiz with its score, the highest value first. An
// orientation with no value yet - nothing answered feeds it - comes last, and
// orientations of the same value keep the quiz's order.
export const getOrientationRanking = (
  survey: Pick<Survey, "orientations">,
  scores: Readonly<Record<string, RunningScore>>,
  gender?: DeclaredGender,
): RankedOrientation[] =>
  survey.orientations
    .map((orientation) => ({
      ...(scores[orientation.id] ?? NO_SCORE),
      orientation: toDisplayOrientation(orientation, gender),
    }))
    .sort(
      (first, second) =>
        (second.value ?? Number.NEGATIVE_INFINITY) -
          (first.value ?? Number.NEGATIVE_INFINITY) || 0,
    );
