import { SURVEY_ANSWER_KINDS } from "@/constants/survey";
import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";
import { getAnswerKind } from "@/utils/survey/questions/getAnswerKind";

// Where an answer stands on the scale of an agree-or-disagree question: the
// place of its step (from "strongly agree", 0, to "strongly disagree", 3),
// read from its wording as getAnswerKind reads it. The place among the
// possible answers is not used: the API's order does not tell the steps
// apart, and a question may lack a step. A question of another type, an
// answer the question does not have and a custom answer have no place.
export const getAnswerPosition = (
  question: SurveyQuestion,
  answer: Pick<SurveyPossibleAnswer, "id">,
): number | undefined => {
  const possibleAnswer = question.possibleAnswers.find(
    ({ id }) => id === answer.id,
  );

  if (!possibleAnswer) return undefined;

  const kind = getAnswerKind(question, possibleAnswer);

  return kind === "custom" ? undefined : SURVEY_ANSWER_KINDS.indexOf(kind);
};
