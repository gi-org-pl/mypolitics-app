import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";

// The landing page offers this many other quizzes.
export const SIMILAR_QUIZ_COUNT = 3;

// The quizzes the section chooses from: the whole catalogue, the most
// popular first.
export const SIMILAR_QUIZ_CANDIDATES: readonly QuizCatalogueEntry[] =
  sortQuizzes(QUIZ_CATALOGUE, "popular");
