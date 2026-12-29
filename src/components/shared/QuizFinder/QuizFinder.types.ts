import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFinderQuestion } from "@/types/quiz-finder";

export interface QuizFinderProps {
  catalogue: readonly QuizCatalogueEntry[]; // the quizzes to choose from
  questions?: readonly QuizFinderQuestion[]; // the questions to ask; default: QUIZ_FINDER_QUESTIONS
  isLoading?: boolean; // the quizzes are being read: the first question's place is held
}
