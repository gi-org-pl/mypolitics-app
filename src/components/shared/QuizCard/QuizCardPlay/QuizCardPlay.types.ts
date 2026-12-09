import type { QuizCardLayout } from "../QuizCard.types";

export interface QuizCardPlayProps {
  layout: QuizCardLayout;
  slug: string; // the quiz the card opens, whose stored progress picks the icon
}
