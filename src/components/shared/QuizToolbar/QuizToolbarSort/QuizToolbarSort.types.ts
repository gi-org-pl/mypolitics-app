import type { QuizSort } from "@/types/quiz-catalogue";

export interface QuizToolbarSortProps {
  value: QuizSort;
  onChange: (value: QuizSort) => void;
}
