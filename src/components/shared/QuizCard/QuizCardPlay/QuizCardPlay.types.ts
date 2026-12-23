import type { QuizCardLayout } from "../QuizCard.types";

export interface QuizCardPlayProps {
  layout: QuizCardLayout;
  slug: string; // the quiz the card opens, whose stored progress picks the icon
  projectId?: string; // its project, when the API gave the quiz: the slug does not name it
}
