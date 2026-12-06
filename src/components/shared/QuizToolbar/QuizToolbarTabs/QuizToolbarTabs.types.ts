import type { QuizCategoryTab } from "@/types/quiz-filters";

export interface QuizToolbarTabsProps {
  value: QuizCategoryTab;
  onChange: (value: QuizCategoryTab) => void;
}
