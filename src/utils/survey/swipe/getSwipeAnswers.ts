import { SWIPE_ANSWER_KINDS, SWIPE_DIRECTIONS } from "@/constants/survey-swipe";
import type { SurveyQuestion } from "@/types/survey";
import type { SwipeDirection } from "@/types/survey-swipe";
import { getScaleSteps } from "@/utils/survey/questions/getScaleSteps";

// The answer each side of the screen stands for, or nothing when the question
// cannot be answered by swiping: only the four steps from for to against, with
// nothing beside them, have sides that need no explaining.
export const getSwipeAnswers = (
  question: Pick<SurveyQuestion, "possibleAnswers">,
): Record<SwipeDirection, string> | undefined => {
  const steps = getScaleSteps(question);

  if (!steps) return undefined;

  const ids = new Map([...steps].map(([id, kind]) => [kind, id]));

  return Object.fromEntries(
    SWIPE_DIRECTIONS.map((direction) => [
      direction,
      ids.get(SWIPE_ANSWER_KINDS[direction]),
    ]),
  ) as Record<SwipeDirection, string>;
};
