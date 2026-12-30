import { SWIPE_ANSWER_KINDS, SWIPE_DIRECTIONS } from "@/constants/survey-swipe";
import type { SurveyQuestion } from "@/types/survey";
import type { SwipeDirection } from "@/types/survey-swipe";

// The answer each side of the screen stands for, or nothing when the question
// cannot be answered by swiping. Only the icons chosen for the answers in the
// quiz say so, never their texts: there must be exactly four answers, with the
// four icons of the scale, one of each.
export const getSwipeAnswers = ({
  possibleAnswers,
}: Pick<SurveyQuestion, "possibleAnswers">):
  | Record<SwipeDirection, string>
  | undefined => {
  const sides = SWIPE_DIRECTIONS.map(
    (direction) =>
      [
        direction,
        possibleAnswers.find(
          ({ step }) => step === SWIPE_ANSWER_KINDS[direction],
        )?.id,
      ] as const,
  );

  if (possibleAnswers.length !== sides.length || sides.some(([, id]) => !id)) {
    return undefined;
  }

  return Object.fromEntries(sides) as Record<SwipeDirection, string>;
};
