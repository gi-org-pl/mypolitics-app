import type { QuizCardLayout } from "../QuizCard.types";

export interface QuizCardPlayProps {
  layout: QuizCardLayout;
  projectId?: string; // of the quiz the card opens, whose stored progress picks the icon
}
