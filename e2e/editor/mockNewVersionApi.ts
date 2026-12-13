import type { Page, Route } from "@playwright/test";

import { ADMIN_ACCOUNT } from "../admin/mockAdminApi";

// A published quiz with no owner and the new version the API starts of it,
// both fictional.
export const LIVE_SURVEY_ID = "1d4c6b8a-0003-4e2f-9a3b-5c7d9e1f2a3b";
export const VERSION_SURVEY_ID = "1d4c6b8a-0103-4e2f-9a3b-5c7d9e1f2a3b";
export const LIVE_TITLE = "Kompas wartości 2026";

export interface NewVersionApiMock {
  writes: { method: string; path: string; body: unknown }[];
}

// The quiz as GET /v1/survey/:id sends it: the version is a copy of the
// published quiz with ids of its own.
const toSurveyReply = (id: string) => {
  const own = (n: number) => `${id.slice(0, 30)}${String(n).padStart(6, "0")}`;

  return {
    id,
    title: LIVE_TITLE,
    description: "Pięć pytań o wartości.",
    isPublic: true,
    slugs: [],
    status: id === LIVE_SURVEY_ID ? "PUBLISHED" : "DRAFT",
    type: "COMMUNITY",
    defaultLanguage: "pl",
    supportedLanguages: ["pl"],
    orientations: [],
    categories: [],
    axis: [],
    questions: [
      {
        id: own(1),
        text: "Miasto powinno zbierać deszczówkę.",
        possibleAnswers: [
          { id: own(2), text: "Tak", weight: 1 },
          { id: own(3), text: "Nie", weight: -1 },
        ],
      },
    ],
  };
};

const answer = (route: Route, status: number, body?: unknown) =>
  route.fulfill({
    status,
    headers: {
      "access-control-allow-origin": route.request().headers().origin ?? "*",
      "access-control-allow-credentials": "true",
      "access-control-allow-methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
      "access-control-allow-headers": "Content-Type, Authorization",
    },
    contentType: "application/json",
    body: body === undefined ? undefined : JSON.stringify(body),
  });

// The API as an admin signed in with Google meets it when a draft read from
// the published quiz becomes its new version: the session, the review state
// of the quiz (no owner until one is assigned), the owner, the new version,
// the public reads of both quizzes, the writes that bring the version to the
// draft, and the status moves. Every write is recorded.
export const mockNewVersionApi = async (
  page: Page,
): Promise<NewVersionApiMock> => {
  const writes: NewVersionApiMock["writes"] = [];
  let owner: string | null = null;
  let versionStatus = "DRAFT";

  await page.route("**/v1/**", (route) => {
    const request = route.request();
    const method = request.method();
    const path = new URL(request.url()).pathname.replace(/^.*\/v1\//, "/");

    if (method === "OPTIONS") return answer(route, 204);
    if (method !== "GET")
      writes.push({ method, path, body: request.postDataJSON() });

    if (path === "/account/me") return answer(route, 200, ADMIN_ACCOUNT);
    if (path === "/account/me/surveys") return answer(route, 200, []);
    if (path === "/survey/review-queue")
      return answer(route, 200, {
        data: [],
        meta: { page: 1, pageSize: 100, totalCount: 0, totalPages: 0 },
      });
    if (path === `/survey/${LIVE_SURVEY_ID}/review`)
      return answer(route, 200, {
        id: LIVE_SURVEY_ID,
        title: LIVE_TITLE,
        type: "COMMUNITY",
        status: "PUBLISHED",
        isPublic: true,
        tags: [],
        slugs: [],
        ownerAccountId: owner,
        previousVersionId: null,
        reviewNote: null,
        createdAt: "2026-12-03T10:00:00.000Z",
      });
    if (method === "PUT" && path === `/survey/${LIVE_SURVEY_ID}/owner`) {
      owner = (request.postDataJSON() as { accountId: string }).accountId;

      return answer(route, 204);
    }
    if (method === "POST" && path === `/survey/${LIVE_SURVEY_ID}/edit`)
      return answer(route, 201, { id: VERSION_SURVEY_ID });
    if (method === "GET" && path.endsWith("/result-sections"))
      return answer(route, 200, []);
    if (
      method === "GET" &&
      (path === `/survey/${LIVE_SURVEY_ID}` ||
        path === `/survey/${VERSION_SURVEY_ID}`)
    )
      return answer(route, 200, toSurveyReply(path.split("/").at(-1) ?? ""));
    if (method === "PUT" && path === `/survey/${VERSION_SURVEY_ID}/status`) {
      versionStatus = (request.postDataJSON() as { status: string }).status;

      return answer(route, 200, {
        surveyId: VERSION_SURVEY_ID,
        status: versionStatus,
        reviewNote: null,
      });
    }
    if (method === "POST" && path.endsWith("/result-sections"))
      return answer(route, 201, {
        id: `${VERSION_SURVEY_ID.slice(0, 30)}a${String(writes.length).padStart(5, "0")}`,
      });
    if (method !== "GET" && path.startsWith(`/survey/${VERSION_SURVEY_ID}`)) {
      if (method === "DELETE" || path.endsWith("-order"))
        return answer(route, 204);

      return answer(
        route,
        method === "POST" ? 201 : 200,
        request.postDataJSON(),
      );
    }

    return answer(route, 404, { statusCode: 404, message: "Not Found" });
  });

  return { writes };
};
