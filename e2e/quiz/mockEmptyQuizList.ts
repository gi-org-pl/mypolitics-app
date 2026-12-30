import type { Page } from "@playwright/test";

import { CORS_HEADERS } from "../survey/mockSurveyApi";

const LIST_ADDRESS = /\/v1\/survey\?/;

// Stands in for an API that lists no quiz. Registered after the other routes
// of the API, so that it is asked first.
export const mockEmptyQuizList = (page: Page): Promise<unknown> =>
  page.route(LIST_ADDRESS, (route) =>
    route.fulfill({ json: [], headers: CORS_HEADERS }),
  );
