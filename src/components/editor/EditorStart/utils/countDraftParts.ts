import type { QuizDraft } from "@/types/quiz-draft";

import type { DraftPartCounts } from "../EditorStart.types";

// How many of each part a draft has, and its default language.
export const countDraftParts = (draft: QuizDraft): DraftPartCounts => ({
  questions: draft.questions.length,
  categories: draft.categories.length,
  orientations: draft.orientations.length,
  axes: draft.axes.length,
  resultModules: draft.resultModules.length,
  language: draft.languages.default,
});
