import type { QuizDraft, QuizDraftIssue } from "@/types/quiz-draft";

import { findAxisIssues } from "./findAxisIssues";
import { findModuleIssues } from "./findModuleIssues";
import { findQuestionIssues } from "./findQuestionIssues";
import { findQuizIssues } from "./findQuizIssues";

// Everything "Do uzupełnienia" lists for a draft, computed from it on every
// change and never stored: the quiz, then its axes, questions and modules in
// their order on screen.
export const validateQuizDraft = (draft: QuizDraft): QuizDraftIssue[] => [
  ...findQuizIssues(draft),
  ...draft.axes.flatMap(findAxisIssues),
  ...draft.questions.flatMap((question) =>
    findQuestionIssues(question, draft.languages.default),
  ),
  ...draft.resultModules.flatMap((module) =>
    findModuleIssues(module, draft.axes),
  ),
];
