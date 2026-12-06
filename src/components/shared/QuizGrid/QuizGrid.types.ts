import type { ReactNode } from "react";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface QuizGridProps {
  quizzes: QuizCatalogueEntry[];
  children?: ReactNode; // one more item after the quizzes, in a slot of its own
}
