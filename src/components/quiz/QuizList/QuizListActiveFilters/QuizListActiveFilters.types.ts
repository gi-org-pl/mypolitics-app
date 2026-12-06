import type { MessageDescriptor } from "@lingui/core";

import type { QuizFilters } from "@/types/quiz-filters";

export interface QuizListActiveFiltersProps {
  filters: QuizFilters;
  count: number; // how many quizzes the narrowed list holds
  onChange: (change: Partial<QuizFilters>) => void;
  onClear: () => void; // every chosen option taken back
}

// A chosen option of the filters as its chip shows it, and the change that
// takes it back.
export interface ActiveQuizFilter {
  key: string;
  group: MessageDescriptor;
  option: MessageDescriptor;
  removal: Partial<QuizFilters>;
}
