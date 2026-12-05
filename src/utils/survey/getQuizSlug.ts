import { QUIZ_PROJECT_IDS } from "@/constants/survey";

// The slug of the quiz a project is, by the map of slugs: the one entry whose
// project it is. The API compares identifiers in lower case, and so does
// this.
export const getQuizSlug = (projectId?: string): string | undefined => {
  const wantedId = projectId?.toLowerCase();

  return Object.entries(QUIZ_PROJECT_IDS).find(
    ([, knownId]) => knownId.toLowerCase() === wantedId,
  )?.[0];
};
