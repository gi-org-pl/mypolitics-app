import type { Page, Request } from "@playwright/test";

// The container the e2e build is made with. Google Tag Manager is never
// reached: the tests answer its address with an empty script.
export const E2E_GTM_ID = "GTM-E2ETEST";

const GTM_ADDRESS = "https://www.googletagmanager.com/**";

// Stands in for Google Tag Manager and records every request to it.
export const mockAnalytics = async (page: Page) => {
  const requests: string[] = [];

  page.on("request", (request: Request) => {
    if (request.url().startsWith("https://www.googletagmanager.com/")) {
      requests.push(request.url());
    }
  });
  await page.route(GTM_ADDRESS, (route) =>
    route.fulfill({ contentType: "text/javascript", body: "" }),
  );

  return requests;
};

// The events the app put on the queue of Google Tag Manager, by name.
export const readEvents = (page: Page) =>
  page.evaluate(() =>
    (window.dataLayer ?? [])
      .filter(
        (entry): entry is { event: string } =>
          typeof entry === "object" && entry !== null && "event" in entry,
      )
      .map((entry) => entry.event),
  );

// The events the app put on the queue, each with what it carries.
export const readEventEntries = (page: Page) =>
  page.evaluate(() =>
    (window.dataLayer ?? []).filter(
      (entry): entry is { event: string } & Record<string, unknown> =>
        typeof entry === "object" && entry !== null && "event" in entry,
    ),
  );
