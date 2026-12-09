import type { Page, Route } from "@playwright/test";

// The account and admin endpoints of the API, answered in the browser. The
// panel sends the session cookie, so an answer names the page's origin and
// allows credentials - a wildcard origin would be refused.
const credentialedHeaders = (route: Route) => ({
  "access-control-allow-origin": route.request().headers().origin ?? "*",
  "access-control-allow-credentials": "true",
  "access-control-allow-methods": "GET, POST, PUT, DELETE, OPTIONS",
  "access-control-allow-headers": "Content-Type, Authorization",
  "content-type": "application/json",
});

const answer = (route: Route, status: number, body?: unknown) =>
  route.request().method() === "OPTIONS"
    ? route.fulfill({ status: 204, headers: credentialedHeaders(route) })
    : route.fulfill({
        status,
        headers: credentialedHeaders(route),
        body: body === undefined ? "" : JSON.stringify(body),
      });

// A fictional admin signed in with Google.
export const ADMIN_ACCOUNT = {
  id: "5a0c2d1e-7b3f-4e6a-9c1d-2f4b6a8c0e12",
  email: "admin@example.com",
  name: "Ala",
  language: "pl",
  status: "ACTIVE",
  termsVersion: "2026-10-01",
  termsAcceptedAt: "2026-10-01",
  emailVerifiedAt: "2026-10-01",
  termsUpToDate: true,
  mfaEnabled: false,
  signedInWith: "google",
  createdAt: "2026-10-01",
  roles: ["CREATOR", "REVIEWER", "ADMIN"],
};

// Fictional quizzes in every status.
export const ADMIN_SURVEYS = [
  {
    id: "1d4c6b8a-0001-4e2f-9a3b-5c7d9e1f2a3b",
    title: "Jak oszczędzać wodę w mieście?",
    status: "READY_FOR_REVIEW",
  },
  {
    id: "1d4c6b8a-0002-4e2f-9a3b-5c7d9e1f2a3b",
    title: "Budżet obywatelski mojej gminy",
    status: "READY_FOR_REVIEW",
  },
  {
    id: "1d4c6b8a-0003-4e2f-9a3b-5c7d9e1f2a3b",
    title: "Kompas wartości 2026",
    status: "PUBLISHED",
  },
  {
    id: "1d4c6b8a-0004-4e2f-9a3b-5c7d9e1f2a3b",
    title: "Samorząd studencki",
    status: "DRAFT",
  },
  {
    id: "1d4c6b8a-0005-4e2f-9a3b-5c7d9e1f2a3b",
    title: "Moi sąsiedzi",
    status: "REJECTED",
  },
];

// The session of the API (GET /v1/account/me) and the list of every quiz
// (GET /v1/survey/all).
export const mockAdminApi = async (
  page: Page,
  account: unknown = ADMIN_ACCOUNT,
  surveys: unknown = ADMIN_SURVEYS,
) => {
  await page.route("**/v1/account/me", (route) =>
    account ? answer(route, 200, account) : answer(route, 401),
  );
  await page.route("**/v1/survey/all**", (route) =>
    answer(route, 200, surveys),
  );
};

// The same admin signed in with a password until they sign in with Google:
// the API's page that leads to Google and back signs them in with Google at
// once and sends the browser home, as the API's callback does. WebKit cannot
// be answered with a redirect status by a route, so the page sends the
// browser on by itself.
export const mockAdminGoogleSignIn = async (page: Page) => {
  let signedInWith = "password";

  await page.route("**/v1/account/me", (route) =>
    answer(route, 200, { ...ADMIN_ACCOUNT, signedInWith }),
  );
  await page.route("**/v1/session/google**", (route) => {
    signedInWith = "google";

    const home = JSON.stringify(new URL("/", page.url()).toString());

    return route.fulfill({
      status: 200,
      contentType: "text/html",
      body: `<!doctype html><script>location.replace(${home});</script>`,
    });
  });
};
