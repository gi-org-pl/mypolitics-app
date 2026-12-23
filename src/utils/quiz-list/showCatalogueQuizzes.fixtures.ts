import { spyOn } from "storybook/test";

import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";

const QUIZZES = QUIZ_CATALOGUE.map((quiz) => ({
  ...quiz,
  surveyId: quiz.slug,
  hasDetails: true,
}));

// Puts the quizzes of the catalogue in place of the API's for a story, known
// at once.
export const showCatalogueQuizzes = () => {
  quizCatalogueStore.keep("pl", QUIZZES);
  spyOn(quizCatalogueStore, "read").mockResolvedValue(QUIZZES);
};
