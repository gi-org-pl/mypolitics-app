import type { QuizFilterCounts, QuizFilters } from "@/types/quiz-filters";

export interface QuizFilterSetProps {
  filters: QuizFilters;
  counts: QuizFilterCounts;
  resultCount: number;
  isSortShown: boolean; // the order is among the filters where the toolbar has no room for its own control
  onChange: (change: Partial<QuizFilters>) => void;
  onDone: () => void;
}
