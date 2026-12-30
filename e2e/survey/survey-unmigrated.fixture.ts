import { surveyFixture } from "./survey.fixture";

export const UNMIGRATED_QUIZ_SLUG = "quiz-bez-wynikow";

// The same small quiz with nothing to show as a result: the app keeps no list
// of result modules for its identifier.
export const unmigratedSurveyFixture = {
  ...surveyFixture,
  id: "7d2f4a10-3c5b-4e6d-8f90-1a2b3c4d5e6f",
  projectId: "5ab50822-0000-4000-8000-000000000000",
  slugs: [UNMIGRATED_QUIZ_SLUG],
};
