import type { Page, Request } from "@playwright/test";

// The container the e2e build is made with. Google Tag Manager is never
// reached: the tests answer its address with a script of their own.
export const E2E_GTM_ID = "GTM-E2ETEST";

// The Google Analytics tag the stand-in for the container adds to the page.
export const E2E_GOOGLE_TAG_ID = "G-E2ETEST";

const GTM_ADDRESS = "https://www.googletagmanager.com/**";

const CONTAINER_SCRIPT = `
  const tag = document.createElement("script");
  tag.src = "https://www.googletagmanager.com/gtag/js?id=${E2E_GOOGLE_TAG_ID}";
  document.head.append(tag);
`;

// Stands in for Google Tag Manager, which only adds an empty Google Analytics
// tag to the page, and records every request to it.
export const mockAnalytics = async (page: Page) => {
  const requests: string[] = [];

  page.on("request", (request: Request) => {
    if (request.url().startsWith("https://www.googletagmanager.com/")) {
      requests.push(request.url());
    }
  });
  await page.route(GTM_ADDRESS, (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: route.request().url().includes("/gtm.js") ? CONTAINER_SCRIPT : "",
    }),
  );

  return requests;
};

// Whether the Google Analytics tag of the page is switched off.
export const readIsTagDisabled = (page: Page) =>
  page.evaluate(
    (key) => Reflect.get(window, key) === true,
    `ga-disable-${E2E_GOOGLE_TAG_ID}`,
  );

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
