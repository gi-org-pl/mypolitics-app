import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

import { getQuizzesWithSpecialTag } from "./getQuizzesWithSpecialTag";

// The quiz in the hero of the home page: the first one tagged for it. The home
// page and the standing address (`HERO_ADDRESS`) both read it here.
export const getHeroQuiz = (
  quizzes: readonly QuizCatalogueEntry[],
): QuizCatalogueEntry | undefined =>
  getQuizzesWithSpecialTag(quizzes, "hero")[0];
