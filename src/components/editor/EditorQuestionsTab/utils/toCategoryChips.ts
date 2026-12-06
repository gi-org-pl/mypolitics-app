import type { QuestionCardQuestion } from "@/components/editor/QuestionCard/QuestionCard.types";
import type { CategoryOption } from "@/types/editor";

import type { QuestionsCategoryChip } from "../EditorQuestionsTab.types";

// One chip per category of the quiz, in their order, with the number of
// questions in it.
export const toCategoryChips = (
  categories: readonly CategoryOption[],
  questions: readonly Pick<QuestionCardQuestion, "categoryId">[],
): QuestionsCategoryChip[] =>
  categories.map(({ id, name }) => ({
    id,
    name,
    count: questions.filter(({ categoryId }) => categoryId === id).length,
  }));
