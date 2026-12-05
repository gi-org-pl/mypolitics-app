import { SURVEY_SCALE_ANSWER_KINDS } from "@/constants/survey";
import type {
  SurveyAnswerKind,
  SurveyPossibleAnswer,
  SurveyQuestion,
} from "@/types/survey";

// A step the answer names itself - an answer mapped from a quiz draft - is
// used as it is, and the text is not read. Otherwise the answer type of the
// question decides whether the text is read at all: only a scale question
// has steps. The text is looked up among the wordings
// of every language the app is in, whatever language the quiz was asked for.
// A wording that is not among them makes the answer a custom one.
export const getAnswerKind = (
  question: SurveyQuestion,
  answer: SurveyPossibleAnswer,
): SurveyAnswerKind => {
  if (answer.step) {
    return answer.step;
  }

  const step =
    question.answerType === "agree-or-disagree"
      ? SURVEY_SCALE_ANSWER_KINDS.get(answer.text.trim().toLowerCase())
      : undefined;

  return step ?? "custom";
};
