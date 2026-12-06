import type { QuizCardFact, QuizCardLayout } from "../QuizCard.types";

export interface QuizCardFactsProps {
  id: string; // describes the card's link
  facts: QuizCardFact[];
  layout: QuizCardLayout;
}
