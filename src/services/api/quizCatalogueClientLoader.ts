import { i18n } from "@lingui/core";

import type { QuizListEntry } from "@/types/quiz-catalogue";

import { quizCatalogueStore } from "./quizCatalogueStore";

// The loader of the same pages when a person comes to one from another page
// of the app: the list is what the visit already knows, or what the build
// had, so the page opens with its quizzes. The page itself asks the API.
export const quizCatalogueClientLoader = async (): Promise<
  QuizListEntry[] | null
> => (await quizCatalogueStore.restore(i18n.locale)) ?? null;
