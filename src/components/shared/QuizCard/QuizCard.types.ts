import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// tile: the card of a grid. row: the row of a list on a phone. featured: a
// card with a picture of its own beside the text (above it on a phone), for
// the quizzes the home page puts forward.
export type QuizCardLayout = "tile" | "row" | "featured";

// The level of the card's heading: 3 under a section's heading, 2 on a page
// whose only heading above the cards is the page's own.
export type QuizCardHeadingLevel = 2 | 3;

export interface QuizCardProps {
  quiz: QuizCatalogueEntry;
  layout?: QuizCardLayout;
  headingLevel?: QuizCardHeadingLevel;
}
