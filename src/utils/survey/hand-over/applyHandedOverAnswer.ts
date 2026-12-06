import type { SurveySessionAction } from "@/types/survey";
import { skipSessionCategories } from "@/utils/survey/categories/skipSessionCategories";
import { answerQuestion } from "@/utils/survey/questions/answerQuestion";

// The answer to the first question, given on another page, becomes the first
// entry of a session that has none yet: the session skips its category
// select, as its skip button does, and stands at the second question. A
// session that has entries already keeps them and ignores the answer, and so
// does a session whose first question does not have it - the quiz changed
// since the answer was given.
export const applyHandedOverAnswer: SurveySessionAction<[answerId: string]> = (
  survey,
  session,
  answerId,
) => {
  if (session.entries.length > 0) return session;

  const answered = answerQuestion(
    survey,
    skipSessionCategories(survey, session),
    answerId,
  );

  return answered.entries.length > 0 ? answered : session;
};
