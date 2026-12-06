import type { QuizTilePicture } from "../HomeQuizzesTile.types";

export interface HomeQuizzesTileRowProps {
  href: string;
  countLabel: string; // "13 quizów"
  pictures: QuizTilePicture[]; // the stack takes the first three
}
