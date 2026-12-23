import type { MessageDescriptor } from "@lingui/core";
import { useLingui } from "@lingui/react";
import { useRef } from "react";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import { countQuizFilterOptions } from "@/utils/quiz-filters/countQuizFilterOptions";
import { filterQuizzes } from "@/utils/quiz-filters/filterQuizzes";
import { useQuizFilters } from "@/utils/quiz-filters/useQuizFilters";

// What the list of all quizzes shows for the filters in the address: every
// quiz that matches them, in their order, and how many each option of the
// filters would list. "Wyczyść filtry" takes the chosen options back and
// leaves the search, the tab and the order. The control that clears goes
// away with what it cleared, so the focus moves to the list (`panelRef`).
export const useQuizList = (quizzes: readonly QuizCatalogueEntry[]) => {
  const { i18n } = useLingui();
  const { filters, changeFilters, clearFilters } = useQuizFilters();
  const panelRef = useRef<HTMLDivElement>(null);
  const focusPanel = () => panelRef.current?.focus({ preventScroll: true });
  const translate = (message: MessageDescriptor) => i18n._(message);

  return {
    filters,
    changeFilters,
    clearFilters: () => {
      clearFilters();
      focusPanel();
    },
    clearOptions: () => {
      changeFilters({ resultKinds: [], tags: [], lengths: [] });
      focusPanel();
    },
    panelRef,
    shown: filterQuizzes(quizzes, filters, translate),
    counts: countQuizFilterOptions(quizzes, filters, translate),
  };
};
