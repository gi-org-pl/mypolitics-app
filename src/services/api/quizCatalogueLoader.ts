import { DEFAULT_LANGUAGE } from "@/constants/common";
import { getQuizCatalogue } from "@/services/api/client/getQuizCatalogue";
import { getRequiredQuizCatalogue } from "@/services/api/client/getRequiredQuizCatalogue";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { readQuizListMinimum } from "@/utils/quiz-list/readQuizListMinimum";

let catalogue: Promise<QuizListEntry[] | null> | undefined;

const readCatalogue = async (): Promise<QuizListEntry[] | null> => {
  const minimum = readQuizListMinimum(import.meta.env.VITE_QUIZ_LIST_MIN);

  return minimum === undefined
    ? getQuizCatalogue(DEFAULT_LANGUAGE, async () => undefined).catch(
        () => null,
      )
    : getRequiredQuizCatalogue(minimum, DEFAULT_LANGUAGE);
};

// The loader of the pages that list quizzes: it runs only when the site is
// built, so that the prerendered HTML holds the quizzes the API had then.
// Every page of the build shares one reading. An API that does not answer
// then leaves the pages to read the list in the browser, except in a build
// that needs the list (`VITE_QUIZ_LIST_MIN`), which stops.
export const quizCatalogueLoader = (): Promise<QuizListEntry[] | null> => {
  catalogue ??= readCatalogue();

  return catalogue;
};
