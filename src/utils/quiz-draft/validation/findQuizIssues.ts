import {
  MIN_QUESTIONS_TO_SEND,
  QUIZ_DRAFT_LIMITS,
} from "@/constants/quiz-draft";
import type { QuizDraft, QuizDraftIssue } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

import { isBlank } from "@/utils/text/isBlank";

// The issues of the quiz as a whole: its title, whether it has orientations,
// enough questions and a result module, and the soft limits of its lists.
export const findQuizIssues = (draft: QuizDraft): QuizDraftIssue[] => {
  const lang = draft.languages.default;
  const issues: QuizDraftIssue[] = [];
  const add = (
    code: QuizDraftIssue["code"],
    tab: QuizDraftIssue["tab"],
    blocking = true,
  ) => issues.push({ code, tab, blocking });

  if (isBlank(readCopy(draft.copies, "title", lang, lang)))
    add("quiz.title", "basics");
  if (draft.orientations.length === 0) add("orientations.none", "basics");
  if (draft.questions.length < MIN_QUESTIONS_TO_SEND)
    add("questions.few", "questions");
  if (draft.resultModules.length === 0) add("modules.none", "results");
  if (draft.orientations.length > QUIZ_DRAFT_LIMITS.orientations)
    add("limit.orientations", "basics", false);
  if (draft.axes.length > QUIZ_DRAFT_LIMITS.axes)
    add("limit.axes", "basics", false);
  if (draft.questions.length > QUIZ_DRAFT_LIMITS.questions)
    add("limit.questions", "questions", false);
  if (draft.categories.length > QUIZ_DRAFT_LIMITS.categories)
    add("limit.categories", "questions", false);
  if (draft.resultModules.length > QUIZ_DRAFT_LIMITS.resultModules)
    add("limit.modules", "results", false);

  return issues;
};
