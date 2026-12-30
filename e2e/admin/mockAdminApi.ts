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

// A fictional reviewer who is not an admin, signed in with Google.
export const REVIEWER_ACCOUNT = {
  ...ADMIN_ACCOUNT,
  id: "5a0c2d1e-7b3f-4e6a-9c1d-2f4b6a8c0e13",
  email: "recenzent@example.com",
  name: "Ola",
  roles: ["CREATOR", "REVIEWER"],
};

interface MockSurvey {
  id: string;
  title: string;
  status: string;
  tags?: string[];
  slugs?: string[];
  previousVersionId?: string; // the quiz it is a new version of
}

// Fictional quizzes in every status, oldest first.
export const ADMIN_SURVEYS: MockSurvey[] = [
  {
    id: "1d4c6b8a-0001-4e2f-9a3b-5c7d9e1f2a3b",
    title: "Jak oszczędzać wodę w mieście?",
    status: "READY_FOR_REVIEW",
  },
  {
    id: "1d4c6b8a-0002-4e2f-9a3b-5c7d9e1f2a3b",
    title: "Budżet obywatelski mojej gminy",
    status: "READY_FOR_REVIEW",
    tags: ["politics", "history"],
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

// A quiz as the review queue and the review state of one quiz give it.
const toReviewItem = (survey: MockSurvey, index: number) => ({
  ...survey,
  type: "COMMUNITY",
  isPublic: true,
  tags: survey.tags ?? [],
  slugs: survey.slugs ?? [],
  ownerAccountId: null,
  previousVersionId: survey.previousVersionId ?? null,
  reviewNote: null,
  createdAt: new Date(Date.UTC(2026, 10, 1 + index, 10)).toISOString(),
});

// A quiz as the list of every quiz gives it (GET /v1/survey/all): the solves
// are those of its project, which a new version shares with the one before.
const toListItem = (survey: MockSurvey) => ({
  id: survey.id,
  title: survey.title,
  status: survey.status,
  tags: survey.tags ?? [],
  slugs: survey.slugs ?? [],
  questionCount: 12,
  orientations: [],
  project: {
    id: `project-${survey.previousVersionId ?? survey.id}`,
    totalSolvedSurveys: 340,
  },
});

// A text as the API compares titles: without diacritics (the stroked l
// included), in lower case, with single spaces.
const toSearchText = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ł/g, "l")
    .replace(/Ł/g, "L")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

// A page of the review queue (GET /v1/survey/review-queue) as the API
// answers it: the quizzes in the statuses asked for - without them, those
// that wait for a review - with one of the tags asked for and a title that
// contains the search, if any, in their order, a page at a time.
const answerReviewQueue = (route: Route, surveys: MockSurvey[]) => {
  const query = new URL(route.request().url()).searchParams;
  const statuses = (query.get("status") ?? "READY_FOR_REVIEW").split(",");
  const page = Number(query.get("page") ?? 1);
  const pageSize = Number(query.get("pageSize") ?? 100);
  const tags = query.get("tags")?.split(",") ?? [];
  const search = toSearchText(query.get("search") ?? "");
  const matching = surveys.filter(
    (survey) =>
      statuses.includes(survey.status) &&
      toSearchText(survey.title).includes(search) &&
      (tags.length === 0 ||
        tags.some((tag) => survey.tags?.includes(tag) ?? false)),
  );

  return answer(route, 200, {
    data: matching
      .slice((page - 1) * pageSize, page * pageSize)
      .map(toReviewItem),
    meta: {
      page,
      pageSize,
      totalCount: matching.length,
      totalPages: Math.ceil(matching.length / pageSize),
    },
  });
};

// The review state of one quiz (GET /v1/survey/:id/review), in any status;
// a quiz the API does not have is a 404.
const answerReview = (route: Route, surveys: MockSurvey[]) => {
  const id = new URL(route.request().url()).pathname.split("/").at(-2);
  const index = surveys.findIndex((survey) => survey.id === id);

  return index < 0
    ? answer(route, 404, {})
    : answer(route, 200, toReviewItem(surveys[index], index));
};

const isAdmin = (account: unknown) =>
  typeof account === "object" &&
  account !== null &&
  "roles" in account &&
  Array.isArray(account.roles) &&
  account.roles.includes("ADMIN");

// The session of the API (GET /v1/account/me), the review queue
// (GET /v1/survey/review-queue), the review state of one quiz
// (GET /v1/survey/:id/review) and the list of every quiz with its questions
// and solves (GET /v1/survey/all), which only an admin may read.
export const mockAdminApi = async (
  page: Page,
  account: unknown = ADMIN_ACCOUNT,
  surveys: MockSurvey[] = ADMIN_SURVEYS,
) => {
  await page.route("**/v1/account/me", (route) =>
    account ? answer(route, 200, account) : answer(route, 401),
  );
  await page.route("**/v1/survey/review-queue**", (route) =>
    answerReviewQueue(route, surveys),
  );
  await page.route("**/v1/survey/*/review", (route) =>
    answerReview(route, surveys),
  );
  await page.route("**/v1/survey/all**", (route) =>
    isAdmin(account)
      ? answer(route, 200, surveys.map(toListItem))
      : answer(route, 403, {}),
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
