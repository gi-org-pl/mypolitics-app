import type { QuizCardLayout } from "../QuizCard.types";

export interface QuizCardTitleProps {
  id: string; // names the card's link
  name: string;
  logoUrl?: string;
  layout: QuizCardLayout;
}
