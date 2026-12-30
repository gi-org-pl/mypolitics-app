import { useLingui } from "@lingui/react";
import { useRef } from "react";

import type { QuizCatalogueEntry, QuizText } from "@/types/quiz-catalogue";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { countQuizFilterOptions } from "@/utils/quiz-filters/countQuizFilterOptions";
import { filterQuizzes } from "@/utils/quiz-filters/filterQuizzes";
import { isQuizListNarrowed } from "@/utils/quiz-filters/isQuizListNarrowed";
import { toQuizListHref } from "@/utils/quiz-filters/toQuizListHref";
import { useQuizFilters } from "@/utils/quiz-filters/useQuizFilters";

import { HOME_GRID_LENGTH } from "../HomeQuizzes.constants";

// What the "Quizy" section of the home page shows for the filters in the
// address. Left alone, the grid holds the most popular of the quizzes the
// page does not show above it, so each quiz is on the page once - or, when
// every quiz is above it, the most popular of them all, as the empty state
// belongs to a search; a search or a filter looks through every quiz, as the
// person asked for one. The tile
// counts the quizzes the list of all quizzes will hold with the same
// filters, and shows pictures of those the grid does not. Clearing takes the
// button that did it away, so the focus moves to the list (`panelRef`).
export const useHomeQuizzes = (
  quizzes: readonly QuizCatalogueEntry[],
  catalogue: readonly QuizCatalogueEntry[],
) => {
  const { i18n } = useLingui();
  const { filters, changeFilters, clearFilters } = useQuizFilters();
  const panelRef = useRef<HTMLDivElement>(null);
  const translate = (text: QuizText) => readQuizText(text, i18n);
  const matching = filterQuizzes(catalogue, filters, translate);
  const isWhole = isQuizListNarrowed(filters) || quizzes.length === 0;
  const shown = (
    isWhole ? matching : filterQuizzes(quizzes, filters, translate)
  ).slice(0, HOME_GRID_LENGTH);
  const notShown = matching.filter((quiz) => !shown.includes(quiz));

  return {
    filters,
    changeFilters,
    clearFilters: () => {
      clearFilters();
      panelRef.current?.focus({ preventScroll: true });
    },
    panelRef,
    shown,
    count: matching.length,
    counts: countQuizFilterOptions(catalogue, filters, translate),
    pictures: notShown.length > 0 ? notShown : matching,
    href: toQuizListHref(filters),
  };
};
