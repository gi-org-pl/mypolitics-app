import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import {
  ORIENTATION_START,
  ORIENTATION_STEP,
} from "../HomeQuizzesTile.constants";
import type { QuizTilePicture } from "../HomeQuizzesTile.types";

// So many pictures of the quizzes, going round them again when there are
// fewer quizzes than pictures; each shows another orientation of its quiz.
// No quiz, no picture.
export const toTilePictures = (
  quizzes: readonly QuizCatalogueEntry[],
  length: number,
): QuizTilePicture[] =>
  quizzes.length === 0
    ? []
    : Array.from({ length }, (_, index) => ({
        key: `${quizzes[index % quizzes.length].slug}-${index}`,
        quiz: quizzes[index % quizzes.length],
        offset: index * ORIENTATION_STEP + ORIENTATION_START,
      }));
