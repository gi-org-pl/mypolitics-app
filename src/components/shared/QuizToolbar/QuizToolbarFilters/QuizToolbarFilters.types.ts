import type { QuizFilters } from "@/types/quiz-filters";

import type { QuizToolbarGroups } from "../QuizToolbar.types";

export interface QuizToolbarFiltersProps {
  filters: QuizFilters;
  groups: QuizToolbarGroups;
  resultCount: number;
  onChange: (change: Partial<QuizFilters>) => void;
}
