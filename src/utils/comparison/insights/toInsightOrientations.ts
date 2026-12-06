import type { ScoreTotal } from "@/types/checkpoint";
import type { InsightOrientation } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import { isNumber } from "@/utils/number/isNumber";
import { getScoreValue } from "@/utils/running-state/scores/getScoreValue";

// The orientations the cards can pick from: each one every person has a
// value of, with those values in the order of the comparison and how far
// apart the furthest two are. A person with no scores at all - an
// orientation that answered too little of the quiz to be placed - leaves
// nothing to pick.
export const toInsightOrientations = (
  orientations: readonly Orientation[],
  scores: readonly (Record<string, ScoreTotal> | undefined)[],
): InsightOrientation[] => {
  if (scores.some((person) => person === undefined)) return [];

  return orientations.flatMap((orientation) => {
    const values = scores.map((person) => {
      const total = person?.[orientation.id];

      return total ? getScoreValue(total) : undefined;
    });

    if (!values.every(isNumber)) return [];

    const rounded = values.map((value) => Math.round(value));

    return [
      {
        orientation,
        values: rounded,
        spread: Math.max(...rounded) - Math.min(...rounded),
      },
    ];
  });
};
