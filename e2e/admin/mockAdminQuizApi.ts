import type { Page, Route } from "@playwright/test";

// A fictional quiz as GET /v1/survey/:id sends it.
export const REVIEWED_QUIZ = {
  title: "Jak oszczędzać wodę w mieście?",
  description: "Pięć pytań o deszczówkę, zieleń i opłaty.",
  isPublic: true,
  slugs: [],
  type: "COMMUNITY",
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  orientations: [],
  categories: [],
  axis: [],
  questions: [
    {
      id: "7c1e0a52-0001-4d3b-8f6a-2b4c6d8e0f11",
      text: "Miasto powinno zbierać deszczówkę z dachów budynków publicznych.",
      possibleAnswers: [
        { id: "7c1e0a52-0101-4d3b-8f6a-2b4c6d8e0f11", text: "Tak", weight: 1 },
        { id: "7c1e0a52-0102-4d3b-8f6a-2b4c6d8e0f11", text: "Nie", weight: -1 },
      ],
    },
  ],
};

const answer = (route: Route, status: number, body?: unknown) =>
  route.fulfill({
    status,
    headers: {
      "access-control-allow-origin": route.request().headers().origin ?? "*",
      "access-control-allow-credentials": "true",
      "access-control-allow-methods": "GET, PUT, PATCH, OPTIONS",
      "access-control-allow-headers": "Content-Type",
    },
    contentType: "application/json",
    body: body === undefined ? "" : JSON.stringify(body),
  });

interface ReviewedQuizMock {
  quiz?: object;
  sections?: readonly object[];
}

// The quiz of the review (GET /v1/survey/:id), with no result sections of
// its own unless they are given, and its status moves
// (PUT /v1/survey/:id/status), which answer the status asked for. Returns
// the bodies of the moves.
export const mockAdminQuizApi = async (
  page: Page,
  surveyId: string,
  { quiz = REVIEWED_QUIZ, sections = [] }: ReviewedQuizMock = {},
) => {
  const moves: unknown[] = [];

  await page.route(
    (url) => url.pathname.endsWith(`/v1/survey/${surveyId}`),
    (route) =>
      route.request().method() === "OPTIONS"
        ? answer(route, 204)
        : answer(route, 200, { ...quiz, id: surveyId }),
  );
  await page.route(
    (url) => url.pathname.endsWith(`/v1/survey/${surveyId}/result-sections`),
    (route) => answer(route, 200, sections),
  );
  await page.route(
    (url) => url.pathname.endsWith(`/v1/survey/${surveyId}/status`),
    (route) => {
      if (route.request().method() === "OPTIONS") return answer(route, 204);

      const body = route.request().postDataJSON() as { status: string };

      moves.push(body);

      return answer(route, 200, {
        surveyId,
        status: body.status,
        reviewNote: null,
      });
    },
  );

  return moves;
};

// The edits of the quiz itself (PATCH /v1/survey/:id), over the quiz of
// `mockAdminQuizApi`, which goes on answering the reads. Returns their bodies.
export const mockAdminQuizEditApi = async (page: Page, surveyId: string) => {
  const edits: unknown[] = [];

  await page.route(
    (url) => url.pathname.endsWith(`/v1/survey/${surveyId}`),
    (route) => {
      if (route.request().method() !== "PATCH") return route.fallback();

      edits.push(route.request().postDataJSON());

      return answer(route, 200, { id: surveyId });
    },
  );

  return edits;
};

// The tags of the quiz (PUT /v1/survey/:id/tags), which answer the tags
// sent. Returns the bodies of the saves.
export const mockAdminQuizTagsApi = async (page: Page, surveyId: string) => {
  const saves: unknown[] = [];

  await page.route(
    (url) => url.pathname.endsWith(`/v1/survey/${surveyId}/tags`),
    (route) => {
      if (route.request().method() === "OPTIONS") return answer(route, 204);

      const body = route.request().postDataJSON() as { tags: string[] };

      saves.push(body);

      return answer(route, 200, { surveyId, tags: body.tags });
    },
  );

  return saves;
};

// The slugs of the quiz (PUT /v1/survey/:id/slugs), which answer the slugs
// sent; a list with a slug of `takenSlugs` is refused as another quiz's
// (409, naming it). Returns the bodies of the saves.
export const mockAdminQuizSlugsApi = async (
  page: Page,
  surveyId: string,
  takenSlugs: readonly string[] = [],
) => {
  const saves: unknown[] = [];

  await page.route(
    (url) => url.pathname.endsWith(`/v1/survey/${surveyId}/slugs`),
    (route) => {
      if (route.request().method() === "OPTIONS") return answer(route, 204);

      const body = route.request().postDataJSON() as { slugs: string[] };
      const taken = body.slugs.filter((slug) => takenSlugs.includes(slug));

      saves.push(body);

      return taken.length > 0
        ? answer(route, 409, {
            statusCode: 409,
            message: "Another survey already has these slugs.",
            context: { slugs: taken },
          })
        : answer(route, 200, { surveyId, slugs: body.slugs });
    },
  );

  return saves;
};
