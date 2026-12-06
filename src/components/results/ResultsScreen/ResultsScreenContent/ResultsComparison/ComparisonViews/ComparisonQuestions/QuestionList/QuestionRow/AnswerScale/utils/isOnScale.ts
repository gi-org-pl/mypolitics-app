import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";
import { getAnswerPosition } from "@/utils/comparison/difference/getAnswerPosition";

// Whether everyone's answers can be drawn on the four stops of the scale: a
// question that agrees or disagrees, and every answer given is one of its
// stops. An answer of its own wording has no stop, and would vanish from
// the scale, so the question is drawn as chips instead.
export const isOnScale = (
  question: SurveyQuestion,
  answers: readonly (readonly Pick<SurveyPossibleAnswer, "id">[])[],
): boolean =>
  question.answerType === "agree-or-disagree" &&
  answers
    .flat()
    .every((answer) => getAnswerPosition(question, answer) !== undefined);
