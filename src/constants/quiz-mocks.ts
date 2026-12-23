// The settings of the mock of whole quizzes: the quizzes of the old site
// that are not in the API yet, answered in the browser in the API's own
// shapes. Only the mock module imports this file, and the API client loads
// that module only in a build with `VITE_QUIZ_MOCKS=true`, so no other build
// holds any of it. The quizzes themselves are temporary data:
// `TEMPORARY_MOCKED_QUIZZES` in `src/services/api/temporary-quiz-data/`.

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

// The results of mock quizzes, one key per result, kept in the storage the
// tabs of the browser share, so that a reload of the result page - or the
// page in another tab - still finds them.
export const MOCK_RESULT_STORAGE_KEY_PREFIX = "mypolitics:quiz-mock-result:";
