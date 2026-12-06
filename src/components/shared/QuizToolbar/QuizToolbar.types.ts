import type { QuizFilterCounts, QuizFilters } from "@/types/quiz-filters";

export interface QuizToolbarProps {
  filters: QuizFilters;
  counts: QuizFilterCounts; // how many quizzes each option of "Filtry" would list
  resultCount: number; // how many quizzes the list shows with these filters
  onChange: (change: Partial<QuizFilters>) => void;
}
