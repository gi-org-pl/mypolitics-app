import { QUIZ_PROJECT_IDS } from "@/constants/quiz";

// The slug of a quiz the app has a page for, as the app writes it, for a slug
// in any letter case; nothing for any other quiz.
export const findQuizSlug = (slug?: string): string | undefined => {
  const wantedSlug = slug?.toLowerCase();

  return Object.keys(QUIZ_PROJECT_IDS).find(
    (knownSlug) => knownSlug.toLowerCase() === wantedSlug,
  );
};
