import type { Page, Route } from "@playwright/test";

import { blockApi } from "../api/blockApi";
import { SURVEY_ID, surveyFixture } from "./survey.fixture";

const PROJECT_ADDRESS = "**/v1/project/**";
const SURVEY_ADDRESS = "**/v1/survey/**";
const SECTIONS_ADDRESS = "**/v1/survey/*/result-sections**";
const RESULT_ADDRESS = "**/v1/result";
const RESULT_READ_ADDRESS = "**/v1/result/**";

// The shape of an identifier of the API; any other address of a quiz is a
// slug.
const ID_SHAPE = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

// Whether the quiz handed in has this slug, as the API compares it.
const hasSlug = (survey: unknown, address: string): boolean => {
  const slugs = (survey as { slugs?: unknown } | null)?.slugs;

  return Array.isArray(slugs) && slugs.includes(address.toLowerCase());
};

// Where the build the tests run against sends the request for the result
// link: `playwright.config.ts` gives it to the build. The `.test` domain is
// reserved, so no live address is ever behind it.
export const RESULT_LINK_ADDRESS =
  "https://link.mypolitics.test/v1/result-link";

// Where that build asks for the answer counts of a quiz, given to it the same
// way and under the same reserved domain. The counts are asked for with a
// query, so the route takes whatever follows the address.
export const ANSWER_COUNTS_ADDRESS =
  "https://counts.mypolitics.test/v1/answer-counts";
const ANSWER_COUNTS_ROUTE = `${ANSWER_COUNTS_ADDRESS}**`;

// The app and the API live at different addresses, so the browser asks
// before it posts and reads the reply only when the API allows it.
export const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "*",
};

// What the API sends for a slug no published quiz has.
const MISSING_SLUG_REPLY = {
  statusCode: 404,
  message: "Survey with given slug not found.",
};

export type SurveyApiCall = "result" | "link";

export interface SurveyApiMock {
  projectRequests: string[]; // the addresses the project of the quiz was asked for at
  results: unknown[]; // the bodies of the results that were created, oldest first
  repeatedResults: unknown[]; // the bodies of the results that were sent again and answered "already exists"
  surveyRequests: string[]; // the addresses the quiz was asked for at
  sectionsRequests: string[]; // the addresses the result sections of the quiz were asked for at
  linkRequests: unknown[]; // the bodies of the requests for the result link, oldest first
  countsRequests: string[]; // the addresses the answer counts were asked for at
  calls: SurveyApiCall[]; // every result that was sent and every link that was asked for, in the order they arrived
  setReachable: (isReachable: boolean) => void; // false: the API does not answer
  setResultRefused: (isRefused: boolean) => void; // true: the API refuses every result that is sent
  setStoredWithError: (isWithError: boolean) => void; // true: the API stores a result that is sent, and still answers with an error
  setResultCalculated: (isCalculated: boolean) => void; // false: a stored result stays not calculated; true: it is calculated at the next read
  setLinkAvailable: (isAvailable: boolean) => void; // false: the link endpoint answers "unavailable"
  setAnswerCounts: (counts: unknown) => void; // what the source of answer counts replies with; without it the source does not answer
}

const allowRequest = (route: Route) =>
  route.fulfill({ status: 204, headers: CORS_HEADERS });

// Stands in for the result sections of a quiz, which the app asks for beside
// the quiz: the list it is handed, in every language, or no reply at all when
// they are not reachable. Registered after the route of the quiz, so that it
// is asked first.
export const mockResultSections = async (
  page: Page,
  sections: unknown,
  requests: string[],
  isReachable = true,
): Promise<void> => {
  await page.route(SECTIONS_ADDRESS, (route) => {
    const request = route.request();

    if (request.method() === "OPTIONS") return allowRequest(route);
    if (request.method() !== "GET") return route.abort();

    requests.push(request.url());

    return isReachable
      ? route.fulfill({ json: sections, headers: CORS_HEADERS })
      : route.abort();
  });
};

// An answer as a result is sent with, and the score the API gives one
// orientation for the answers of a result.
export interface SentAnswer {
  questionId: string;
  answerId: string;
}

export interface OrientationScore {
  id: string;
  points: number;
  maxPossible: number;
}

const getSessionId = (result: unknown): string =>
  (result as { sessionId: string }).sessionId;

// Stands in for the API and for the endpoint that sends the result link: no
// test ever reaches a live address. The quiz is the fixture, or the quiz that
// is handed in, answered for any identifier and for the slugs it has; any
// other slug is a quiz the API does not have (404). Its result sections are
// the list that is handed in (none by default). A result is created with 201, and with 409 when one with its
// identifier exists already; it is read as not calculated the first time and
// as calculated from then on, and it names the survey, holds the answers it
// was created with and says when it was stored. It has no scores unless `scoreAnswers` is handed in,
// which counts them from its answers. A link is accepted with 202, and every other request
// to the API but the lists of quizzes is aborted. The source of answer counts does not answer unless a
// test hands it counts, so the questionnaire goes on as without one. Routes
// registered later are asked first, so the catch-all comes first.
export const mockSurveyApi = async (
  page: Page,
  survey: unknown = surveyFixture,
  sections: unknown = [],
  scoreAnswers: (answers: SentAnswer[]) => OrientationScore[] = () => [],
): Promise<SurveyApiMock> => {
  let isApiReachable = true;
  let isResultRefused = false;
  let isStoredWithError = false;
  let isResultCalculated: boolean | undefined;
  let isLinkAvailable = true;
  let answerCounts: unknown;
  const readResultIds = new Set<string>();
  const storedAt = new Map<string, string>();
  const mock: SurveyApiMock = {
    projectRequests: [],
    results: [],
    repeatedResults: [],
    surveyRequests: [],
    sectionsRequests: [],
    linkRequests: [],
    countsRequests: [],
    calls: [],
    setReachable: (isReachable) => {
      isApiReachable = isReachable;
    },
    setResultRefused: (isRefused) => {
      isResultRefused = isRefused;
    },
    setStoredWithError: (isWithError) => {
      isStoredWithError = isWithError;
    },
    setResultCalculated: (isCalculated) => {
      isResultCalculated = isCalculated;
    },
    setLinkAvailable: (isAvailable) => {
      isLinkAvailable = isAvailable;
    },
    setAnswerCounts: (counts) => {
      answerCounts = counts;
    },
  };

  await blockApi(page);

  // Every project names the survey of the fixture as its latest.
  await page.route(PROJECT_ADDRESS, (route) => {
    const request = route.request();

    if (request.method() === "OPTIONS") return allowRequest(route);
    if (request.method() !== "GET" || !isApiReachable) return route.abort();

    mock.projectRequests.push(request.url());

    const projectId = new URL(request.url()).pathname.split("/").at(-1);

    return route.fulfill({
      json: { id: projectId, latestSurveyId: SURVEY_ID },
      headers: CORS_HEADERS,
    });
  });

  await page.route(SURVEY_ADDRESS, (route) => {
    const request = route.request();

    if (request.method() === "OPTIONS") return allowRequest(route);
    if (request.method() !== "GET" || !isApiReachable) return route.abort();

    mock.surveyRequests.push(request.url());

    const address = new URL(request.url()).pathname.split("/").at(-1) ?? "";

    if (!ID_SHAPE.test(address) && !hasSlug(survey, address)) {
      return route.fulfill({
        status: 404,
        json: MISSING_SLUG_REPLY,
        headers: CORS_HEADERS,
      });
    }

    return route.fulfill({ json: survey, headers: CORS_HEADERS });
  });

  await mockResultSections(page, sections, mock.sectionsRequests);

  await page.route(RESULT_ADDRESS, (route) => {
    const request = route.request();

    if (request.method() === "OPTIONS") return allowRequest(route);
    if (request.method() !== "POST" || !isApiReachable) return route.abort();

    const result: unknown = request.postDataJSON();

    mock.calls.push("result");

    if (isResultRefused) {
      return route.fulfill({ status: 400, json: {}, headers: CORS_HEADERS });
    }

    const isStored = mock.results.some(
      (storedResult) => getSessionId(storedResult) === getSessionId(result),
    );

    (isStored ? mock.repeatedResults : mock.results).push(result);

    if (!isStored) {
      storedAt.set(getSessionId(result), new Date().toISOString());

      if (isStoredWithError) {
        return route.fulfill({ status: 500, json: {}, headers: CORS_HEADERS });
      }
    }

    return route.fulfill({
      status: isStored ? 409 : 201,
      json: {},
      headers: CORS_HEADERS,
    });
  });

  await page.route(RESULT_READ_ADDRESS, (route) => {
    const request = route.request();

    if (request.method() === "OPTIONS") return allowRequest(route);
    if (request.method() !== "GET" || !isApiReachable) return route.abort();

    const resultId = decodeURIComponent(
      new URL(request.url()).pathname.split("/").at(-1) ?? "",
    );
    const storedResult = mock.results.find(
      (result) => getSessionId(result) === resultId,
    ) as { surveyId: string; answers: SentAnswer[] } | undefined;

    if (!storedResult) {
      return route.fulfill({ status: 404, json: {}, headers: CORS_HEADERS });
    }

    // Left to itself, the calculation takes one read.
    const isCalculated = isResultCalculated ?? readResultIds.has(resultId);

    readResultIds.add(resultId);

    return route.fulfill({
      json: {
        id: resultId,
        surveyId: storedResult.surveyId,
        results: isCalculated
          ? { orientations: scoreAnswers(storedResult.answers) }
          : null,
        answers: storedResult.answers,
        createdAt: storedAt.get(resultId),
      },
      headers: CORS_HEADERS,
    });
  });

  await page.route(RESULT_LINK_ADDRESS, (route) => {
    const request = route.request();

    if (request.method() === "OPTIONS") return allowRequest(route);
    if (request.method() !== "POST") return route.abort();

    mock.linkRequests.push(request.postDataJSON());
    mock.calls.push("link");

    return route.fulfill({
      status: isLinkAvailable ? 202 : 503,
      headers: CORS_HEADERS,
    });
  });

  await page.route(ANSWER_COUNTS_ROUTE, (route) => {
    const request = route.request();

    if (request.method() === "OPTIONS") return allowRequest(route);
    if (request.method() !== "GET") return route.abort();

    mock.countsRequests.push(request.url());

    return answerCounts === undefined
      ? route.abort()
      : route.fulfill({ json: answerCounts, headers: CORS_HEADERS });
  });

  return mock;
};
