import type { QuizDraft } from "@/types/quiz-draft";

import { updateQuestion } from "./updateQuestion";

// Puts a question in a category of the draft, or in none with `null`. A
// category the draft does not have leaves the draft unchanged.
export const moveQuestionToCategory = (
  draft: QuizDraft,
  questionId: string,
  categoryId: string | null,
): QuizDraft =>
  categoryId !== null && !draft.categories.some(({ id }) => id === categoryId)
    ? draft
    : updateQuestion(draft, questionId, (question) => ({
        ...question,
        categoryId,
      }));
