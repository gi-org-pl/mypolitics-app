import type { QuestionCardQuestion } from "@/components/editor/QuestionCard/QuestionCard.types";
import { containsText } from "@/utils/text/containsText";

import type { QuestionsFilter } from "../EditorQuestionsTab.types";

// Whether the list, narrowed by the search and the category chip, shows a
// question: its text contains the search, and it is in the picked category.
export const isQuestionShown = (
  question: Pick<QuestionCardQuestion, "text" | "categoryId">,
  { search, categoryId }: QuestionsFilter,
): boolean =>
  containsText(question.text, search) &&
  (categoryId === null || question.categoryId === categoryId);
