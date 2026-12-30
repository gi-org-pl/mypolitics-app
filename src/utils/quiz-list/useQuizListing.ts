import { useLingui } from "@lingui/react";
import { useRef } from "react";

import type { QuizCatalogueEntry, QuizText } from "@/types/quiz-catalogue";
import type { QuizListingState } from "@/types/quiz-list";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { countQuizFilterOptions } from "@/utils/quiz-filters/countQuizFilterOptions";
import { filterQuizzes } from "@/utils/quiz-filters/filterQuizzes";
import { useQuizFilters } from "@/utils/quiz-filters/useQuizFilters";

// What a quiz list with a toolbar works on: the filters in the address, every
// quiz of the catalogue that matches them, in their order, and how many each
// option would list. The button that clears the filters goes away with the
// empty state it stands in, so the focus moves to the list (`panelRef`).
export const useQuizListing = (
  catalogue: readonly QuizCatalogueEntry[],
): QuizListingState => {
  const { i18n } = useLingui();
  const { filters, changeFilters, clearFilters } = useQuizFilters();
  const panelRef = useRef<HTMLDivElement>(null);
  const translate = (text: QuizText) => readQuizText(text, i18n);

  return {
    filters,
    changeFilters,
    clearFilters: () => {
      clearFilters();
      panelRef.current?.focus({ preventScroll: true });
    },
    panelRef,
    matching: filterQuizzes(catalogue, filters, translate),
    counts: countQuizFilterOptions(catalogue, filters, translate),
  };
};
