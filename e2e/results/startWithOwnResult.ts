import type { Page } from "@playwright/test";

import { SURVEY_ID } from "../survey/survey.fixture";

// The result was handed in from the browser of this page.
export const startWithOwnResult = (page: Page, resultId: string) =>
  page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
    "mypolitics:own-results",
    JSON.stringify([{ surveyId: SURVEY_ID, resultId }]),
  ] as const);
