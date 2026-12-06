import type {
  QuestionsCategoryChip,
  QuestionsFilter as QuestionsFilterValue,
} from "../EditorQuestionsTab.types";

export interface QuestionsFilterProps {
  filter: QuestionsFilterValue;
  total: number; // the questions of the quiz: "Wszystkie n"
  chips: readonly QuestionsCategoryChip[]; // the quiz's categories, in their order
  canEditCategories: boolean; // false while the quiz waits for review
  onSearchChange: (search: string) => void;
  onCategoryChange: (categoryId: string | null) => void;
  onOpenCategories: () => void;
}
