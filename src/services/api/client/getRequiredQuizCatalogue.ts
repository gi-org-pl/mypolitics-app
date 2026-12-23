import axios from "axios";

import type { QuizListEntry } from "@/types/quiz-catalogue";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";

import { getQuizCatalogue } from "./getQuizCatalogue";
import { getQuizCatalogueItems } from "./getQuizCatalogueItems";

const knowNone = async () => undefined;

// The quizzes of the lists for a build that is published: it rejects when the
// API lists fewer than `minimum` quizzes, or when one it lists is missing from
// the result. The mocks of quizzes stand in for an API that does not answer,
// so the first reading goes past them, unless the build is not to ask the API
// at all. A quiz whose details cannot be read stays in the list, and the build
// names it: its page needs none of them, and its card gets them in the browser.
export const getRequiredQuizCatalogue = async (
  minimum: number,
  language: string,
): Promise<QuizListEntry[]> => {
  const isOffline = import.meta.env.VITE_QUIZ_LIST_OFFLINE === "true";
  const { items } = await getQuizCatalogueItems(
    language,
    knowNone,
    isOffline ? {} : { adapter: axios.getAdapter(axios.defaults.adapter) },
  );

  if (items.length < minimum) {
    throw new Error(
      `The API lists ${items.length} quizzes and the build needs ${minimum}`,
    );
  }

  const quizzes = await getQuizCatalogue(language, knowNone);
  const slugs = new Set(quizzes.map(({ slug }) => slug));
  const missing = items
    .map((item) => toQuizListEntry(item).slug)
    .filter((slug) => !slugs.has(slug));

  if (missing.length > 0) {
    throw new Error(`The list of quizzes lost ${missing.join(", ")}`);
  }

  const bare = quizzes.filter(({ hasDetails }) => !hasDetails);

  if (bare.length > 0) {
    console.warn(
      `Quizzes built without their details: ${bare.map(({ slug }) => slug).join(", ")}`,
    );
  }

  return quizzes;
};
