import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFinderQuestion } from "@/types/quiz-finder";

export interface HomeQuizFinderProps {
  catalogue: readonly QuizCatalogueEntry[]; // the quizzes to choose from
  questions?: readonly QuizFinderQuestion[]; // the questions to ask; default: QUIZ_FINDER_QUESTIONS
}
