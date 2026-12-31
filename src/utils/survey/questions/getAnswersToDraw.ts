import { SURVEY_ANSWER_KINDS } from "@/constants/survey";
import type { SurveyAnswerToDraw, SurveyQuestion } from "@/types/survey";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { getAnswerKind } from "./getAnswerKind";
import { getScaleSteps } from "./getScaleSteps";

// The scale first, in its own order, then the custom answers. Answers of the
// same kind keep the order the API sent them in. A custom answer that is a step
// of the scale by its text keeps its look and place, and names its step.
export const getAnswersToDraw = (
  question: SurveyQuestion,
): SurveyAnswerToDraw[] => {
  const steps = getScaleSteps(question);

  return question.possibleAnswers
    .map((answer) => ({
      id: answer.id,
      label: toSingleLine(answer.text),
      kind: getAnswerKind(question, answer),
      step: steps?.get(answer.id),
    }))
    .sort(
      (first, second) =>
        SURVEY_ANSWER_KINDS.indexOf(first.kind) -
        SURVEY_ANSWER_KINDS.indexOf(second.kind),
    );
};
