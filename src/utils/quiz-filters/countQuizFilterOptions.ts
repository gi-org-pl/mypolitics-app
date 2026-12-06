import type { MessageDescriptor } from "@lingui/core";

import {
  QUIZ_LENGTH_OPTIONS,
  QUIZ_RESULT_KIND_OPTIONS,
} from "@/constants/quiz-filters";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFilterCounts, QuizFilters } from "@/types/quiz-filters";

import { matchesQuizFilters } from "./matchesQuizFilters";

// How many quizzes each option of the filters would list: the quizzes that
// pass every other filter and have that option. The options of one group do
// not narrow each other - choosing "Partie" does not change the count of
// "Ideologie" - so a count says what choosing the option adds.
export const countQuizFilterOptions = (
  quizzes: readonly QuizCatalogueEntry[],
  filters: QuizFilters,
  translate: (message: MessageDescriptor) => string,
): QuizFilterCounts => {
  const count = (narrowed: QuizFilters) =>
    quizzes.filter((quiz) => matchesQuizFilters(quiz, narrowed, translate))
      .length;

  return {
    resultKinds: Object.fromEntries(
      QUIZ_RESULT_KIND_OPTIONS.map(({ value }) => [
        value,
        count({ ...filters, resultKinds: [value] }),
      ]),
    ) as QuizFilterCounts["resultKinds"],
    lengths: Object.fromEntries(
      QUIZ_LENGTH_OPTIONS.map(({ value }) => [
        value,
        count({ ...filters, lengths: [value] }),
      ]),
    ) as QuizFilterCounts["lengths"],
  };
};
