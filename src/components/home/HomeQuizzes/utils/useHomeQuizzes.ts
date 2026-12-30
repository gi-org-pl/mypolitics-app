import { useLingui } from "@lingui/react";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { filterQuizzes } from "@/utils/quiz-filters/filterQuizzes";
import { isQuizListNarrowed } from "@/utils/quiz-filters/isQuizListNarrowed";
import { toQuizListHref } from "@/utils/quiz-filters/toQuizListHref";
import { useQuizListing } from "@/utils/quiz-list/useQuizListing";

import { HOME_GRID_LENGTH } from "../HomeQuizzes.constants";

// What the "Quizy" section of the home page shows for the filters in the
// address. Left alone, the grid holds the most popular of the quizzes the
// page does not show above it, so each quiz is on the page once - or, when
// every quiz is above it, the most popular of them all, as the empty state
// belongs to a search; a search or a filter looks through every quiz, as the
// person asked for one. The tile leads to the list of all quizzes with the
// same filters, and shows pictures of those the grid does not.
export const useHomeQuizzes = (
  quizzes: readonly QuizCatalogueEntry[],
  catalogue: readonly QuizCatalogueEntry[],
) => {
  const { i18n } = useLingui();
  const listing = useQuizListing(catalogue);
  const { filters, matching } = listing;
  const isWhole = isQuizListNarrowed(filters) || quizzes.length === 0;
  const shown = (
    isWhole
      ? matching
      : filterQuizzes(quizzes, filters, (text) => readQuizText(text, i18n))
  ).slice(0, HOME_GRID_LENGTH);
  const notShown = matching.filter((quiz) => !shown.includes(quiz));

  return {
    listing,
    shown,
    pictures: notShown.length > 0 ? notShown : matching,
    href: toQuizListHref(filters),
  };
};
