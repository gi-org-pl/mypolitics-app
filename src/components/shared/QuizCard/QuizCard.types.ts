import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// tile: the card of a grid. row: the row of a list on a phone.
export type QuizCardLayout = "tile" | "row";

export interface QuizCardProps {
  quiz: QuizCatalogueEntry;
  layout?: QuizCardLayout;
}
