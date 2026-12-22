import type { Page } from "@playwright/test";

import { mockAuthApi } from "../account/mockAuthApi";
import { ABOUT_QUIZ_PATH, aboutQuizFixture } from "../quiz/quiz-about.fixture";
import { mockResultsApi } from "../results/mockResultsApi";
import { resultSectionsFixture } from "../results/result.fixture";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { axisSurveyFixture } from "../survey/survey-axis.fixture";

// Prepares a page for the screenshots workflow (.github/workflows/screenshots.yml):
// a route is answered by the API mocks of the e2e suite, so a picture only
// ever shows its fixtures - the result of /results/<RESULT_ID> of
// e2e/results/result.fixture.ts, the quiz of e2e/survey/survey-axis.fixture.ts
// on a quiz address in the debug mode (`?debug`), whose panel then has
// orientations and an axis to show, the quiz of
// e2e/quiz/quiz-about.fixture.ts at its own address, with a description,
// authors and a funder, and the quiz of e2e/survey/survey.fixture.ts
// everywhere else, signed out. A story needs no API.
const mockScreenshotApi = async (
  page: Page,
  shot: { kind: "story" | "route"; target: string },
) => {
  if (shot.kind !== "route") return;

  await mockAuthApi(page);

  if (shot.target.startsWith("/results/")) {
    await mockResultsApi(page);
  } else if (shot.target.startsWith(ABOUT_QUIZ_PATH)) {
    await mockSurveyApi(page, aboutQuizFixture, resultSectionsFixture);
  } else if (/[?&]debug\b/.test(shot.target)) {
    await mockSurveyApi(page, axisSurveyFixture);
  } else {
    await mockSurveyApi(page);
  }
};

export default mockScreenshotApi;
