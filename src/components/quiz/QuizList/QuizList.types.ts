import type { ReactNode } from "react";

import type {
  QuizCatalogueEntry,
  QuizCatalogueStatus,
} from "@/types/quiz-catalogue";

export interface QuizListProps {
  quizzes: QuizCatalogueEntry[]; // every quiz of the catalogue
  status: QuizCatalogueStatus; // where the list of quizzes is
  onRetry: () => void; // reads a list that could not be read again
  intro?: ReactNode; // what comes between the heading of the page and the toolbar (the quiz finder)
}
