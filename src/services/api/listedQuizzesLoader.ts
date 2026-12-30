import { quizCatalogueLoader } from "@/services/api/quizCatalogueLoader";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { uniqueBy } from "@/utils/array/uniqueBy";
import { readQuizListMinimum } from "@/utils/quiz-list/readQuizListMinimum";

// The quizzes of the list that get a page of their own when the site is built:
// all but those with no slug yet, which the list holds at their identifier.
// None in a build that does not need the list (`VITE_QUIZ_LIST_MIN`): what
// such a build has must not depend on whether the API answered.
export const listedQuizzesLoader = async (): Promise<QuizListEntry[]> => {
  if (readQuizListMinimum(import.meta.env.VITE_QUIZ_LIST_MIN) === undefined) {
    return [];
  }

  const quizzes = (await quizCatalogueLoader()) ?? [];

  return uniqueBy(
    quizzes.filter(({ slug, surveyId }) => slug !== surveyId),
    ({ slug }) => slug.toLowerCase(),
  );
};
