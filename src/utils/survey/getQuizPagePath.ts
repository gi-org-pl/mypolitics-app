import { PATHS } from "@/constants/paths";

import { findQuizSlug } from "./findQuizSlug";

// The address of the page of a quiz, by its slug in any letter case;
// nothing for a quiz the app has no page for yet.
export const getQuizPagePath = (slug: string): string | undefined => {
  const knownSlug = findQuizSlug(slug);

  return knownSlug === undefined ? undefined : PATHS.quiz(knownSlug);
};
