import type { Page } from "@playwright/test";

import { readQuizList } from "./readQuizList.mjs";

// Every address of the API, whichever host the build asks.
const API_ADDRESS = /^https?:\/\/[^/]+\/api\/v1\//;
const LIST_ADDRESS = /\/v1\/survey\?/;

// Keeps every request to the API in the browser: the lists of quizzes are
// those of the test data, and nothing else is answered. Routes registered
// later are asked first, so a mock registers its own after this one.
export const blockApi = async (page: Page): Promise<void> => {
  await page.route(API_ADDRESS, (route) => route.abort());
  await page.route(LIST_ADDRESS, (route) =>
    route.fulfill({
      json: readQuizList(route.request().url()),
      headers: { "access-control-allow-origin": "*" },
    }),
  );
};
