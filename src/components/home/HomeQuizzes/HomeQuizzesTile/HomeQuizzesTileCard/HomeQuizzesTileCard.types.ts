import type { QuizTilePicture } from "../HomeQuizzesTile.types";

export interface HomeQuizzesTileCardProps {
  href: string;
  countLabel: string; // "13 quizów"
  pictures: QuizTilePicture[];
}
