import type { RefObject } from "react";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFilterCounts, QuizFilters } from "@/types/quiz-filters";

// A quiz list narrowed by the filters in the address, as `useQuizListing`
// reads it and the shared listing draws it.
export interface QuizListingState {
  filters: QuizFilters;
  changeFilters: (change: Partial<QuizFilters>) => void;
  clearFilters: () => void; // every filter back to its default, the focus on the list
  panelRef: RefObject<HTMLDivElement | null>; // the element that holds the list
  matching: QuizCatalogueEntry[]; // every quiz the filters leave, in their order
  counts: QuizFilterCounts;
}
