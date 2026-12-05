import { QUIZ_PROJECT_IDS } from "@/constants/survey";

// The slug a quiz is taken at, by the project it belongs to: the way back
// from a result to its quiz. Nothing for a project the app has no address
// for.
export const getQuizSlug = (projectId?: string): string | undefined =>
  projectId === undefined
    ? undefined
    : Object.entries(QUIZ_PROJECT_IDS).find(
        ([, knownId]) => knownId.toLowerCase() === projectId.toLowerCase(),
      )?.[0];
