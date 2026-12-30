import { SWIPE_ANSWER_KINDS, SWIPE_DIRECTIONS } from "@/constants/survey-swipe";
import type { SurveyQuestion } from "@/types/survey";
import type { SwipeDirection } from "@/types/survey-swipe";

import { getAnswersToDraw } from "../questions/getAnswersToDraw";

// The answer each side of the screen stands for, or nothing when the question
// cannot be answered by swiping: it can when its answers are exactly the four
// steps of the scale, one of each.
export const getSwipeAnswers = (
  question: SurveyQuestion,
): Record<SwipeDirection, string> | undefined => {
  const answers = getAnswersToDraw(question);
  const sides = SWIPE_DIRECTIONS.map((direction) => {
    const [answer, ...others] = answers.filter(
      ({ kind }) => kind === SWIPE_ANSWER_KINDS[direction],
    );

    return [direction, others.length === 0 ? answer?.id : undefined] as const;
  });

  if (answers.length !== sides.length || sides.some(([, id]) => !id)) {
    return undefined;
  }

  return Object.fromEntries(sides) as Record<SwipeDirection, string>;
};
