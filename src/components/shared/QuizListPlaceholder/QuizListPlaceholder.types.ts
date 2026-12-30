import type { ReactNode } from "react";

import type { QuizCatalogueStatus } from "@/types/quiz-catalogue";

export interface QuizListPlaceholderProps {
  status: QuizCatalogueStatus;
  skeleton: ReactNode; // the shapes of the list
  children: ReactNode; // the list, drawn once the quizzes are there
  onRetry: () => void;
}
