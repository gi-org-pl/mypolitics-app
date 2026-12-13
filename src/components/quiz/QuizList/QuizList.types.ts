import type { ReactNode } from "react";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface QuizListProps {
  quizzes: QuizCatalogueEntry[]; // every quiz of the catalogue
  intro?: ReactNode; // what comes between the heading of the page and the toolbar (the quiz finder)
}
