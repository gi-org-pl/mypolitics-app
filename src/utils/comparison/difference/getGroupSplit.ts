import { UNSCALED_ANSWER_DISTANCE } from "@/constants/comparison";
import type { GroupSplit } from "@/types/comparison";
import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";
import { isNumber } from "@/utils/number/isNumber";

import { getAnswerPosition } from "./getAnswerPosition";

// How a group stands on one question, from the answer each person chose
// (absent = they did not answer). The spread is the distance between the two
// answers furthest apart: on the scale the number of steps between the
// lowest and the highest answer; without a scale 0 when all chose the same
// answer and UNSCALED_ANSWER_DISTANCE otherwise. The group is unanimous when
// at least two answered and all of them chose the same answer.
export const getGroupSplit = (
  question: Pick<SurveyQuestion, "answerType" | "possibleAnswers">,
  answers: readonly (Pick<SurveyPossibleAnswer, "id"> | undefined)[],
): GroupSplit => {
  const given = answers.filter((answer) => answer !== undefined);

  if (given.length < 2) return { isUnanimous: false };

  const isUnanimous = given.every(({ id }) => id === given[0].id);
  const positions = given
    .map((answer) => getAnswerPosition(question, answer))
    .filter(isNumber);
  const spread =
    positions.length === given.length
      ? Math.max(...positions) - Math.min(...positions)
      : isUnanimous
        ? 0
        : UNSCALED_ANSWER_DISTANCE;

  return { spread, isUnanimous };
};
