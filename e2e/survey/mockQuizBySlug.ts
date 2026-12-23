import type { Page } from "@playwright/test";

import { CORS_HEADERS } from "./mockSurveyApi";
import { europeanElectionSurveyFixture } from "./survey-european-election.fixture";

// Stands in for one more quiz of the API beside the one `mockSurveyApi`
// answers: the quiz at this slug, under this name. Call it after that mock,
// so that its route is asked first.
export const mockQuizBySlug = async (
  page: Page,
  { slug, name }: { slug: string; name: string },
): Promise<void> => {
  const { pathname } = new URL(`/v1/survey/${slug}`, "https://localhost");

  await page.route(
    (address) => address.pathname.endsWith(pathname),
    (route) =>
      route.request().method() === "OPTIONS"
        ? route.fulfill({ status: 204, headers: CORS_HEADERS })
        : route.fulfill({
            json: { ...europeanElectionSurveyFixture, slugs: [slug], name },
            headers: CORS_HEADERS,
          }),
  );
};
