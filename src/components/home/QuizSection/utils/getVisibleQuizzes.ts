import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

import type { QuizTab } from "../QuizSection.types";

// The quizzes a tab lists: every quiz on "all", the quizzes of the category
// on the others. The order of the list is kept.
export const getVisibleQuizzes = (
  quizzes: QuizCatalogueEntry[],
  tab: QuizTab,
): QuizCatalogueEntry[] =>
  tab === "all" ? quizzes : quizzes.filter((quiz) => quiz.category === tab);
