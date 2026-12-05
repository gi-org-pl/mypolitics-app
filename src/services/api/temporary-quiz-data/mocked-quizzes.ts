import type { MockedQuizSource } from "@/types/quiz-mock";

// TEMPORARY: the registry of the mocks of whole quizzes - the quizzes of the
// old site that are not in the API yet, answered in the browser in the API's
// own shapes. Loaded only through `loadTemporaryMockedQuizzes` (`index.ts`),
// which the API client calls only in a build with `VITE_QUIZ_MOCKS=true`.

// The quizzes the mock serves, by slug, each with the Mongo identifier of its
// survey on the old site and the loader of its upload bundle: the bodies that
// create the quiz in the API (`quizBundleSchema`), made from the old site's
// data by `toQuizBundle`. Each bundle is a chunk of its own, loaded on the
// first request about its quiz. The slug and the identifier of the project
// are in `MOCKED_QUIZ_PROJECT_IDS` (`src/constants/survey.ts`) as well, where
// a test keeps the two in step.
export const TEMPORARY_MOCKED_QUIZZES: Record<string, MockedQuizSource> = {
  "wyborczy-2023": {
    legacySurveyId: "64ff89410de1e01720325717",
    load: async () =>
      (await import("@/constants/quiz-mock-wyborczy-2023.json")).default,
  },
  "warszawski-radar-wyborczy": {
    legacySurveyId: "6604a6317ccfd000081658cf",
    load: async () =>
      (await import("@/constants/quiz-mock-warszawski-radar-wyborczy.json"))
        .default,
  },
  "eurowyborczy-2024": {
    legacySurveyId: "664b9e8421aaa90007ed7bdd",
    load: async () =>
      (await import("@/constants/quiz-mock-eurowyborczy-2024.json")).default,
  },
  "polityka-usa": {
    legacySurveyId: "604d5c724cb55b0006901e9b",
    load: async () =>
      (await import("@/constants/quiz-mock-polityka-usa.json")).default,
  },
};
