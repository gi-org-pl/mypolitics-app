import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface HomeQuizzesTileProps {
  href: string; // the list of all quizzes, with the search and filters of the home page
  count: number; // how many quizzes that list holds
  quizzes: QuizCatalogueEntry[]; // the quizzes whose pictures it shows: the ones the home page does not
}

// One picture of a quiz on the tile, and which of its orientations it shows.
export interface QuizTilePicture {
  key: string;
  quiz: QuizCatalogueEntry;
  offset: number;
}
