import type { MessageDescriptor } from "@lingui/core";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFilters } from "@/types/quiz-filters";
import { containsText } from "@/utils/text/containsText";

import { getQuizLength } from "./getQuizLength";

// Whether a quiz is one a list narrowed by these filters shows: its name or
// description contains the search (in the language the list is read in), it
// is of the chosen category, it tells one of the chosen result kinds, has
// one of the chosen tags (as the API's ?tags= does) and takes one of the
// chosen lengths. A group with nothing chosen lets every quiz through; a quiz
// whose time is not known has no length to choose.
export const matchesQuizFilters = (
  quiz: QuizCatalogueEntry,
  filters: QuizFilters,
  translate: (message: MessageDescriptor) => string,
): boolean => {
  const length = getQuizLength(quiz.minutes);

  return (
    (containsText(translate(quiz.name), filters.query) ||
      (quiz.description !== undefined &&
        containsText(translate(quiz.description), filters.query))) &&
    (filters.category === "all" || quiz.category === filters.category) &&
    (filters.resultKinds.length === 0 ||
      filters.resultKinds.some((kind) => quiz.resultKinds.includes(kind))) &&
    (filters.tags.length === 0 ||
      filters.tags.some((tag) => quiz.tags.includes(tag))) &&
    (filters.lengths.length === 0 ||
      (length !== undefined && filters.lengths.includes(length)))
  );
};
