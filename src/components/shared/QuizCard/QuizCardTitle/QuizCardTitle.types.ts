import type { QuizCardHeadingLevel, QuizCardLayout } from "../QuizCard.types";

export interface QuizCardTitleProps {
  name: string;
  logoUrl?: string;
  layout: QuizCardLayout;
  to?: string; // the quiz's page: the title is the card's link. None: an example's card, with no link
  describedBy?: string; // the ids of what the link is described by
  level?: QuizCardHeadingLevel;
}
