import type { Page, Route } from "@playwright/test";

import { CORS_HEADERS } from "./mockSurveyApi";
import {
  PROBE_ID,
  PROBE_TAG,
  probeSurveyFixture,
} from "./survey-probe.fixture";

const reply = (route: Route, json: unknown) =>
  route.request().method() === "OPTIONS"
    ? route.fulfill({ status: 204, headers: CORS_HEADERS })
    : route.fulfill({ json, headers: CORS_HEADERS });

// Stands in for a survey of a study that is on: the list of quizzes with its
// tag, and the survey itself. Call it after `mockSurveyApi`, so that its
// routes are asked first; the hand-in of the survey reaches that mock.
export const mockProbe = async (page: Page): Promise<void> => {
  await page.route(
    ({ pathname, searchParams }) =>
      pathname.endsWith("/v1/survey") && searchParams.get("tags") === PROBE_TAG,
    (route) => reply(route, [probeSurveyFixture]),
  );
  await page.route(
    ({ pathname }) => pathname.endsWith(`/v1/survey/${PROBE_ID}`),
    (route) => reply(route, probeSurveyFixture),
  );
};
