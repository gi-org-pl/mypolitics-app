import type { MockedQuizSource } from "@/types/quiz-mock";

// The mocks of whole quizzes: the quizzes of the old site that are not in the
// API yet, answered in the browser in the API's own shapes. Only the mock
// module imports this file, and the API client loads that module only in a
// build with `VITE_QUIZ_MOCKS=true`, so no other build holds any of it.

// The quizzes the mock serves, by slug, each with the Mongo identifier of its
// survey and the loader of its files. The slug and the identifier of the
// project are in `MOCKED_QUIZ_PROJECT_IDS` (`src/constants/survey.ts`) as
// well, where a test keeps the two in step.
export const MOCKED_QUIZ_SOURCES: Record<string, MockedQuizSource> = {};

// The identifiers the old site does not have are made from their parent's
// (`toMockId`) with a fixed ending: the project from its survey, the answers
// from their question - the steps of the scale by their place on it, the
// author's own answers by their place among them.
export const MOCK_ID_SUFFIXES = {
  project: 0x1,
  scaleAnswer: 0x1_00,
  customAnswer: 0x2_00,
} as const;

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
