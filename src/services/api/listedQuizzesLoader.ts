import { QUIZ_PROJECT_IDS as QUIZ_PAGE_PROJECT_IDS } from "@/constants/quiz";
import { quizCatalogueLoader } from "@/services/api/quizCatalogueLoader";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { uniqueBy } from "@/utils/array/uniqueBy";
import { readQuizListMinimum } from "@/utils/quiz-list/readQuizListMinimum";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

// The quizzes of the list that get a page of their own when the site is built,
// besides those the app has a page for by itself (`QUIZ_PROJECT_IDS`) and
// those with no address yet, which the list holds at their identifier. None in
// a build that does not need the list (`VITE_QUIZ_LIST_MIN`): what such a
// build has must not depend on whether the API answered.
export const listedQuizzesLoader = async (): Promise<QuizListEntry[]> => {
  if (readQuizListMinimum(import.meta.env.VITE_QUIZ_LIST_MIN) === undefined) {
    return [];
  }

  const quizzes = (await quizCatalogueLoader()) ?? [];

  return uniqueBy(
    quizzes.filter(
      ({ slug, surveyId }) =>
        slug !== surveyId &&
        findQuizSlug(slug, QUIZ_PAGE_PROJECT_IDS) === undefined,
    ),
    ({ slug }) => slug.toLowerCase(),
  );
};
