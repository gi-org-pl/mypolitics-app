import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";

// Where an answer stands on the scale of an agree-or-disagree question: its
// place among the possible answers, from the first (0) on. A question of
// another type has no scale, and an answer the question does not have has no
// place.
export const getAnswerPosition = (
  question: Pick<SurveyQuestion, "answerType" | "possibleAnswers">,
  answer: Pick<SurveyPossibleAnswer, "id">,
): number | undefined => {
  if (question.answerType !== "agree-or-disagree") return undefined;

  const position = question.possibleAnswers.findIndex(
    ({ id }) => id === answer.id,
  );

  return position === -1 ? undefined : position;
};
