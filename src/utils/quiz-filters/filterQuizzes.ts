import type { QuizCatalogueEntry, QuizText } from "@/types/quiz-catalogue";
import type { QuizFilters } from "@/types/quiz-filters";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";

import { matchesQuizFilters } from "./matchesQuizFilters";

// The quizzes a list narrowed by these filters shows, in the order they
// choose.
export const filterQuizzes = (
  quizzes: readonly QuizCatalogueEntry[],
  filters: QuizFilters,
  translate: (text: QuizText) => string,
): QuizCatalogueEntry[] =>
  sortQuizzes(
    quizzes.filter((quiz) => matchesQuizFilters(quiz, filters, translate)),
    filters.sort,
  );
