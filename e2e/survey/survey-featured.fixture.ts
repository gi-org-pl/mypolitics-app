import { QUIZ_PROJECT_IDS } from "../../src/constants/quiz";
import { surveyFixture } from "./survey.fixture";

// The same small quiz as the latest of the project of the featured quiz: a
// quiz without a slug is at the address the app keeps for its project, so
// `surveyFixture` would lead a visitor on to the identity quiz.
export const featuredSurveyFixture = {
  ...surveyFixture,
  projectId: QUIZ_PROJECT_IDS.prezydencki2025,
};
