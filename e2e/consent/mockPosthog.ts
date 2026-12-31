import { gunzipSync } from "node:zlib";

import type { Page, Request } from "@playwright/test";

import { POSTHOG_HOST } from "../../src/constants/posthog";

// The key the e2e build is made with, invented. PostHog is never reached:
// the library sends nothing from a browser that is driven by a test, and the
// tests that hide that answer its address themselves.
export const E2E_POSTHOG_KEY = "phc_E2ETEST";

export interface PosthogRequest {
  url: string;
  referrer: string;
  body: string; // as the page sent it, unpacked
  events: { event: string; properties: Record<string, unknown> }[];
}

const readRequest = async (request: Request): Promise<PosthogRequest> => {
  const { referer = "" } = await request.allHeaders();
  const sent = request.postDataBuffer() ?? Buffer.from("{}");
  const isPacked = sent[0] === 0x1f && sent[1] === 0x8b;
  const body = (isPacked ? gunzipSync(sent) : sent).toString();

  return {
    url: request.url(),
    referrer: referer,
    body,
    events: JSON.parse(body).batch ?? [],
  };
};

// Stands in for PostHog and records every request to it, in the order they
// arrived. The page looks like one a person opened, so the library sends.
export const mockPosthog = async (page: Page) => {
  const requests: PosthogRequest[] = [];

  await page.addInitScript(() => {
    const userAgent = navigator.userAgent.replace("Headless", "");
    const shown = { webdriver: false, userAgent, userAgentData: undefined };

    for (const [name, value] of Object.entries(shown)) {
      Object.defineProperty(Navigator.prototype, name, { get: () => value });
    }
  });
  await page.route(`${POSTHOG_HOST}/**`, async (route) => {
    requests.push(await readRequest(route.request()));
    await route.fulfill({
      headers: { "Access-Control-Allow-Origin": "*" },
      json: { status: 1 },
    });
  });

  return requests;
};

// What PostHog keeps in the storage of the browser, by name.
export const readPosthogStorage = (page: Page) =>
  page.evaluate(() =>
    [...Object.keys(localStorage), ...Object.keys(sessionStorage)].filter(
      (key) => /^(ph_|__ph_)/.test(key),
    ),
  );
