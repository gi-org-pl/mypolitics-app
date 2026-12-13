import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface HomeQuizFinderResultsProps {
  quizzes: QuizCatalogueEntry[];
  isFocusedOnMount?: boolean; // the first card's link takes the focus when the list appears
}
