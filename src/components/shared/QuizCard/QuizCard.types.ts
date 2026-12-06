import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// tile: the card of a grid. row: the row of a list on a phone. featured: a
// card with a picture of its own beside the text (above it on a phone), for
// the quizzes the home page puts forward.
export type QuizCardLayout = "tile" | "row" | "featured";

export interface QuizCardProps {
  quiz: QuizCatalogueEntry;
  layout?: QuizCardLayout;
}
