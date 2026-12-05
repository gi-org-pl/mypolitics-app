import { QUIZ_PROJECT_IDS } from "@/constants/survey";

import { findQuizSlug } from "./findQuizSlug";

// The project of a quiz the app can open, by its slug in any letter case.
export const getProjectId = (slug?: string): string | undefined => {
  const knownSlug = findQuizSlug(slug);

  return knownSlug === undefined ? undefined : QUIZ_PROJECT_IDS[knownSlug];
};
