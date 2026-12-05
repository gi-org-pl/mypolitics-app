import { QUIZ_PROJECT_IDS } from "@/constants/survey";

import { findQuizSlug } from "./findQuizSlug";

export const getProjectId = (slug?: string): string | undefined => {
  const knownSlug = findQuizSlug(slug);

  return knownSlug === undefined ? undefined : QUIZ_PROJECT_IDS[knownSlug];
};
