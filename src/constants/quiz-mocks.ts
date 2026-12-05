import type { MockedQuizSource } from "@/types/quiz-mock";

// The mocks of whole quizzes: the quizzes of the old site that are not in the
// API yet, answered in the browser in the API's own shapes. Only the mock
// module imports this file, and the API client loads that module only in a
// build with `VITE_QUIZ_MOCKS=true`, so no other build holds any of it.

// The quizzes the mock serves, by slug, each with the Mongo identifier of its
// survey on the old site and the loader of its upload bundle: the bodies that
// create the quiz in the API (`quizBundleSchema`), kept next to this file as
// `quiz-mock-<slug>.json` and made from the old site's data by `toQuizBundle`.
// Each bundle is a chunk of its own, loaded on the first request about its
// quiz. The slug and the identifier of the project are in
// `MOCKED_QUIZ_PROJECT_IDS` (`src/constants/survey.ts`) as well, where a test
// keeps the two in step.
export const MOCKED_QUIZ_SOURCES: Record<string, MockedQuizSource> = {
  "wyborczy-2023": {
    legacySurveyId: "64ff89410de1e01720325717",
    load: async () => (await import("./quiz-mock-wyborczy-2023.json")).default,
  },
  "warszawski-radar-wyborczy": {
    legacySurveyId: "6604a6317ccfd000081658cf",
    load: async () =>
      (await import("./quiz-mock-warszawski-radar-wyborczy.json")).default,
  },
  "eurowyborczy-2024": {
    legacySurveyId: "664b9e8421aaa90007ed7bdd",
    load: async () =>
      (await import("./quiz-mock-eurowyborczy-2024.json")).default,
  },
  "polityka-usa": {
    legacySurveyId: "604d5c724cb55b0006901e9b",
    load: async () => (await import("./quiz-mock-polityka-usa.json")).default,
  },
};

// The identifiers the bundle does not hold are made from their parent's
// (`toMockId`) with a fixed ending: from the survey, its project and its
// result sections by their place; from a question, its answers by their
// place. The API makes its own for them when the bundle is sent.
export const MOCK_ID_SUFFIXES = {
  project: 0x1,
  resultSection: 0x1_00,
  answer: 0x1_00,
} as const;

// The colour of an orientation the old site gave none, which the API needs.
export const MOCK_DEFAULT_COLOR = "#757575";

// The four steps of the scale of a question of the old site, in the order
// they are drawn, in the wordings of the identity quiz. Each feeds the
// orientations of its side of the question's effects with its weight.
export const MOCK_SCALE_ANSWERS = [
  { text: "Zdecydowanie za", weight: 2, side: "agree" },
  { text: "Częściowo za", weight: 1, side: "agree" },
  { text: "Częściowo przeciw", weight: 1, side: "disagree" },
  { text: "Zdecydowanie przeciw", weight: 2, side: "disagree" },
] as const;

// The quizzes of the old site are mocked in Polish only.
export const MOCK_LANGUAGE = "pl";

// What the API sends of a survey that it does not take from the old site.
export const MOCK_ALGORITHM = "default";
export const MOCK_DEFAULT_SURVEY_TYPE = "COMMUNITY";

// The results of mock quizzes, one key per result, kept in the tab's storage
// so that a reload of the result page still finds them.
export const MOCK_RESULT_STORAGE_KEY_PREFIX = "mypolitics:quiz-mock-result:";
