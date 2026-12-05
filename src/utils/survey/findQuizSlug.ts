import { QUIZ_PROJECT_IDS } from "@/constants/survey";

// The slug of a quiz the app knows, as the app writes it, for a slug in any
// letter case; nothing for a quiz the app does not know. By default every
// quiz the app can open, the mocked ones in a build with the mocks; a map of
// fewer quizzes (those with a page of their own) can be given.
export const findQuizSlug = (
  slug?: string,
  projectIds: Readonly<Record<string, string>> = QUIZ_PROJECT_IDS,
): string | undefined => {
  const wantedSlug = slug?.toLowerCase();

  return Object.keys(projectIds).find(
    (knownSlug) => knownSlug.toLowerCase() === wantedSlug,
  );
};
