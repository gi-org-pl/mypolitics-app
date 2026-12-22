import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface HomeFeaturedProps {
  quizzes: readonly QuizCatalogueEntry[];
  isLoading?: boolean; // the quizzes are being read: their places are held
}
