import type { Page, Route } from "@playwright/test";

import { MOCK_ACCOUNT } from "../account/mockAuthApi";

// The API as the editor's send for review and its saves to the account meet
// it, answered in the browser: the session, the account's list of quizzes,
// the review read of a survey, and the survey writes. A survey the editor
// makes is the person's draft, as the API makes a creator's new survey - or,
// from an admin session, a draft with no owner, which the account's list
// leaves out until the admin becomes its owner - and takes the writes
// that update it in place (orientations, categories, questions, their
// order). Every write is recorded. Fictional account.
export const SURVEY_ID = "5a0e7c1b-3d2f-4e6a-9b8c-0000000000f1";

export interface PublishApiMock {
  writes: { method: string; path: string; body: unknown }[];
  // What the account's list says of the survey from now on: a reviewer
  // returning it with a note, or approving it.
  setStatus: (status: string, reviewNote?: string) => void;
  // The roles the session has from the next read: the person is made, or
  // stops being, an admin.
  setRoles: (roles: string[]) => void;
}

interface PublishApiOptions {
  roles?: string[];
  failSurvey?: boolean; // the new survey's request ends in a server error
  // A send for review is refused as incomplete (422), with these problems.
  notReady?: { code: string; path: string }[];
}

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

export const mockPublishApi = async (
  page: Page,
  {
    roles: initialRoles = ["CREATOR"],
    failSurvey = false,
    notReady,
  }: PublishApiOptions = {},
): Promise<PublishApiMock> => {
  let roles = initialRoles;
  const writes: PublishApiMock["writes"] = [];
  let survey:
    | {
        status: string;
        reviewNote: string | null;
        title: string;
        ownerAccountId: string | null;
      }
    | undefined;
  let sections = 0;

  await page.route("**/v1/**", (route) => {
    const request = route.request();
    const method = request.method();
    const path = new URL(request.url()).pathname.replace(/^.*\/v1\//, "/");

    if (method === "OPTIONS") return answer(route, 204);
    if (method !== "GET")
      writes.push({ method, path, body: request.postDataJSON() });

    if (path === "/account/me")
      return answer(route, 200, { ...MOCK_ACCOUNT, roles });
    if (path === "/account/me/surveys")
      return answer(
        route,
        200,
        survey?.ownerAccountId
          ? [
              {
                id: SURVEY_ID,
                createdAt: "2026-12-06T09:00:00.000Z",
                algorithm: "default",
                version: 1,
                defaultLanguage: "pl",
                title: survey.title,
                type: "COMMUNITY",
                isPublic: false,
                status: survey.status,
                reviewNote: survey.reviewNote,
              },
            ]
          : [],
      );
    if (method === "POST" && path === "/survey") {
      if (failSurvey) return answer(route, 500, { statusCode: 500 });

      const { title } = request.postDataJSON() as { title: { pl: string } };
      survey = {
        status: "DRAFT",
        reviewNote: null,
        title: title.pl,
        ownerAccountId: roles.includes("ADMIN") ? null : MOCK_ACCOUNT.id,
      };

      return answer(route, 201, { id: SURVEY_ID });
    }
    if (method === "GET" && path === `/survey/${SURVEY_ID}/review` && survey)
      return roles.includes("ADMIN")
        ? answer(route, 200, {
            id: SURVEY_ID,
            title: survey.title,
            type: "COMMUNITY",
            status: survey.status,
            isPublic: false,
            tags: [],
            slugs: [],
            ownerAccountId: survey.ownerAccountId,
            previousVersionId: null,
            reviewNote: survey.reviewNote,
            createdAt: "2026-12-06T09:00:00.000Z",
          })
        : answer(route, 403, { statusCode: 403, message: "Forbidden" });
    if (method === "POST" && path.endsWith("/axis"))
      return answer(route, 201, request.postDataJSON());
    if (method === "POST" && path.endsWith("/result-sections")) {
      sections += 1;

      return answer(route, 201, {
        id: `5a0e7c1b-3d2f-4e6a-9b8c-00000000a${String(sections).padStart(3, "0")}`,
      });
    }
    if (method === "PUT" && path.endsWith("/status") && survey) {
      const { status } = request.postDataJSON() as { status: string };

      if (notReady && status === "READY_FOR_REVIEW")
        return answer(route, 422, {
          statusCode: 422,
          message: "Survey is not ready for review.",
          context: { problems: notReady },
        });
      survey = { ...survey, status, reviewNote: null };

      return answer(route, 200, {
        surveyId: SURVEY_ID,
        status,
        reviewNote: null,
      });
    }
    if (method === "PUT" && path === `/survey/${SURVEY_ID}/owner` && survey) {
      const { accountId } = request.postDataJSON() as { accountId: string };
      survey = { ...survey, ownerAccountId: accountId };

      return answer(route, 200, { id: SURVEY_ID, ownerAccountId: accountId });
    }
    // The writes that bring the survey up to date: they answer as the API
    // does, the new or changed item, or nothing.
    if (
      survey &&
      method !== "GET" &&
      (path === `/survey/${SURVEY_ID}` ||
        path.startsWith(`/survey/${SURVEY_ID}/`))
    ) {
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

  return {
    writes,
    setRoles: (next) => {
      roles = next;
    },
    setStatus: (status, reviewNote) => {
      if (survey)
        survey = { ...survey, status, reviewNote: reviewNote ?? null };
    },
  };
};
