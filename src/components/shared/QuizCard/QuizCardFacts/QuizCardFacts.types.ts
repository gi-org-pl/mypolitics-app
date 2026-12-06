import type { QuizCatalogueFact } from "@/types/quiz-catalogue";

import type { QuizCardLayout } from "../QuizCard.types";

export interface QuizCardFactsProps {
  id: string; // describes the card's link
  facts: QuizCatalogueFact[];
  layout: QuizCardLayout;
}
