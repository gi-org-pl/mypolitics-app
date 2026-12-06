import type { AnswerPicker, FillScope } from "@/types/debug";
import type { SurveySessionAction } from "@/types/survey";
import { clamp } from "@/utils/number/clamp";

import { setSessionEntries } from "./setSessionEntries";

// Auto-fill: the first `count` questions of the quiz are done with the answers
// the picker gives - every question when no count is given. With the
// "remaining" scope the entries the session has are kept and only the
// questions after them are filled; with "all" every one of them is answered
// again. Entries past the count are dropped, so a count is also a jump to
// the question right after it.
export const fillSessionAnswers: SurveySessionAction<
  [pick: AnswerPicker, scope: FillScope, count?: number]
> = (survey, session, pick, scope, count = survey.questions.length) => {
  const end = clamp(Math.trunc(count), 0, survey.questions.length);
  const kept = scope === "remaining" ? session.entries.slice(0, end) : [];
  const filled = survey.questions
    .slice(kept.length, end)
    .map((question) => ({ questionId: question.id, answerId: pick(question) }));

  return setSessionEntries(survey, session, [...kept, ...filled]);
};
