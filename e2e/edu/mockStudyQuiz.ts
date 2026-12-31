import type { Page } from "@playwright/test";

import { STUDY_QUIZ_ITEM } from "../../src/utils/vitest/studyQuizItem.fixtures";
import { readQuizList } from "../api/quizReplies.mjs";
import { CORS_HEADERS } from "../survey/mockSurveyApi";

const LIST_ADDRESS = /\/v1\/survey\?/;
const DETAILS_ADDRESS = `**/v1/survey/${STUDY_QUIZ_ITEM.id}?*`;

// Stands in for an API that lists the quiz of the youth democracy survey
// beside the quizzes of the test data. Registered after the other routes of
// the API, so that it is asked first.
export const mockStudyQuiz = async (page: Page): Promise<void> => {
  await page.route(LIST_ADDRESS, (route) =>
    route.fulfill({
      json: [...readQuizList(route.request().url()), STUDY_QUIZ_ITEM],
      headers: CORS_HEADERS,
    }),
  );
  await page.route(DETAILS_ADDRESS, (route) =>
    route.fulfill({ json: STUDY_QUIZ_ITEM, headers: CORS_HEADERS }),
  );
};
