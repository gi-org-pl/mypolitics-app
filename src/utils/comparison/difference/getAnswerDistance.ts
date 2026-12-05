import { UNSCALED_ANSWER_DISTANCE } from "@/constants/comparison";
import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";
import { isNumber } from "@/utils/number/isNumber";

import { getAnswerPosition } from "./getAnswerPosition";

// How far the answer of one side is from the answers of the other side to a
// question. On the scale of an agree-or-disagree question it is the number of
// steps to the nearest of the other answers (an orientation may have several);
// without a scale it is 0 for the same answer and UNSCALED_ANSWER_DISTANCE for
// another one. There is no distance when a side has no answer.
export const getAnswerDistance = (
  question: Pick<SurveyQuestion, "answerType" | "possibleAnswers">,
  answer: Pick<SurveyPossibleAnswer, "id"> | undefined,
  otherAnswers: readonly Pick<SurveyPossibleAnswer, "id">[],
): number | undefined => {
  if (!answer || otherAnswers.length === 0) return undefined;

  const position = getAnswerPosition(question, answer);
  const others = otherAnswers
    .map((other) => getAnswerPosition(question, other))
    .filter(isNumber);

  if (isNumber(position) && others.length > 0) {
    return Math.min(...others.map((other) => Math.abs(other - position)));
  }

  return otherAnswers.some(({ id }) => id === answer.id)
    ? 0
    : UNSCALED_ANSWER_DISTANCE;
};
