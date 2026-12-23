import { spyOn } from "storybook/test";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

// Puts the quizzes of the prepared list in place of the API's for a story,
// known at once.
export const showCatalogueQuizzes = () => {
  quizCatalogueStore.keep("pl", QUIZ_CATALOGUE);
  spyOn(quizCatalogueStore, "read").mockResolvedValue(QUIZ_CATALOGUE);
};
