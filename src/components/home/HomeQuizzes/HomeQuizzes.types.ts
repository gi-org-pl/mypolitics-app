import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface HomeQuizzesProps {
  quizzes: QuizCatalogueEntry[]; // the quizzes the page does not show above the grid
  catalogue: QuizCatalogueEntry[]; // every quiz: what a search looks through and the list of all quizzes holds
  onCreate: () => void;
}
