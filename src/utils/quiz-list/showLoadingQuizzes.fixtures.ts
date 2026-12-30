import { spyOn } from "storybook/test";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";

// The first page of a visit for a story: no quiz is known yet and the answer
// of the API never comes.
export const showLoadingQuizzes = () => {
  spyOn(quizCatalogueStore, "peek").mockReturnValue(undefined);
  spyOn(quizCatalogueStore, "restore").mockReturnValue(new Promise(() => {}));
  spyOn(quizCatalogueStore, "read").mockReturnValue(new Promise(() => {}));
};
