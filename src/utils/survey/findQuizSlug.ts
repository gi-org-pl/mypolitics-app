import { QUIZ_PROJECT_IDS } from "@/constants/survey";

// The slug of a quiz the app knows, as the app writes it, for a slug in any
// letter case; nothing for a quiz the app does not know.
export const findQuizSlug = (slug?: string): string | undefined => {
  const wantedSlug = slug?.toLowerCase();

  return Object.keys(QUIZ_PROJECT_IDS).find(
    (knownSlug) => knownSlug.toLowerCase() === wantedSlug,
  );
};
