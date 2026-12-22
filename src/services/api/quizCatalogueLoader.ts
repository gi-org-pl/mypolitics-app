import { DEFAULT_LANGUAGE } from "@/constants/common";
import { getQuizCatalogue } from "@/services/api/client/getQuizCatalogue";
import type { QuizListEntry } from "@/types/quiz-catalogue";

let catalogue: Promise<QuizListEntry[] | null> | undefined;

// The loader of the pages that list quizzes: it runs only when the site is
// built, so that the prerendered HTML holds the quizzes the API had then.
// Every page of the build shares one reading. An API that does not answer
// then leaves the pages to read the list in the browser.
export const quizCatalogueLoader = (): Promise<QuizListEntry[] | null> => {
  catalogue ??= getQuizCatalogue(DEFAULT_LANGUAGE, async () => undefined).catch(
    () => null,
  );

  return catalogue;
};
