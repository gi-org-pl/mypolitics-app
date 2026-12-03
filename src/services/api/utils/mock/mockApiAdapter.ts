import axios, {
  type AxiosAdapter,
  AxiosError,
  type AxiosResponse,
  HttpStatusCode,
  type InternalAxiosRequestConfig,
} from "axios";

import {
  MOCK_PROJECT_ID,
  MOCK_RESULTS_STORAGE_KEY,
  MOCK_SURVEY_ID,
} from "@/constants/api";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import type { ResultInput } from "@/types/survey";
import { SurveyLoadStatus } from "@/types/survey";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";
import { getRunningScores } from "@/utils/running-state/scores/getRunningScores";

import { toMockSurveyResponse } from "./toMockSurveyResponse";

// A stand-in for the API, for working on a quiz the API does not have yet.
// It is switched on by `VITE_API_MOCK=true` (`yarn dev:mock`) and is never
// part of a build without it.
//
// It answers the four requests a quiz and its result make - the project, the
// survey, handing a result in and reading it - for the one quiz it holds.
// Every other request goes to the network as it would without it. A result
// is kept in the browser, so its page survives a reload, and it is
// calculated when it is read, by the arithmetic the API uses - the one the
// app counts with during the quiz.

const PROJECT_PATH = /\/v1\/project\/([^/?]+)$/;
const SURVEY_PATH = /\/v1\/survey\/([^/?]+)$/;
const RESULT_PATH = /\/v1\/result$/;
const RESULT_READ_PATH = /\/v1\/result\/([^/?]+)$/;

const networkAdapter = axios.getAdapter(axios.defaults.adapter);

const respond = (
  config: InternalAxiosRequestConfig,
  status: number,
  data: unknown = null,
): Promise<AxiosResponse> => {
  const response: AxiosResponse = {
    data,
    status,
    statusText: String(status),
    headers: {},
    config,
  };

  return status < HttpStatusCode.BadRequest
    ? Promise.resolve(response)
    : Promise.reject(
        new AxiosError(
          `Request failed with status code ${status}`,
          AxiosError.ERR_BAD_REQUEST,
          config,
          null,
          response,
        ),
      );
};

const readStoredResults = (): Record<string, ResultInput> => {
  try {
    const stored = localStorage.getItem(MOCK_RESULTS_STORAGE_KEY);

    return stored ? (JSON.parse(stored) as Record<string, ResultInput>) : {};
  } catch {
    return {};
  }
};

const storeResult = (input: ResultInput) => {
  try {
    localStorage.setItem(
      MOCK_RESULTS_STORAGE_KEY,
      JSON.stringify({ ...readStoredResults(), [input.sessionId]: input }),
    );
  } catch {
    // Without storage the result is lost on a reload, and only then.
  }
};

const toResultResponse = (input: ResultInput) => {
  const loaded = readSurvey(toMockSurveyResponse(), MOCK_SURVEY_ID, "pl");

  if (loaded.status !== SurveyLoadStatus.Ready) return undefined;

  const { survey } = loaded;
  const scores = getRunningScores(
    survey,
    getResultQuestions(survey, input.answers),
    input.prioritizedCategories,
  );

  return {
    surveyId: input.surveyId,
    results: {
      orientations: Object.entries(scores).map(([id, score]) => ({
        id,
        points: score.points,
        maxPossible: score.maximum,
      })),
    },
    answers: input.answers,
  };
};

export const mockApiAdapter: AxiosAdapter = (config) => {
  const url = config.url ?? "";
  const method = config.method?.toLowerCase() ?? "get";

  const projectId = PROJECT_PATH.exec(url)?.[1];

  if (method === "get" && projectId === MOCK_PROJECT_ID) {
    return respond(config, HttpStatusCode.Ok, {
      id: MOCK_PROJECT_ID,
      latestSurveyId: MOCK_SURVEY_ID,
    });
  }

  const surveyId = SURVEY_PATH.exec(url)?.[1];

  if (method === "get" && surveyId === MOCK_SURVEY_ID) {
    return respond(config, HttpStatusCode.Ok, toMockSurveyResponse());
  }

  if (method === "post" && RESULT_PATH.test(url)) {
    const input = JSON.parse(String(config.data)) as ResultInput;

    if (input.surveyId !== MOCK_SURVEY_ID) return networkAdapter(config);

    const isRepeated = input.sessionId in readStoredResults();

    storeResult(input);

    return respond(
      config,
      isRepeated ? HttpStatusCode.Conflict : HttpStatusCode.Created,
    );
  }

  const resultId = RESULT_READ_PATH.exec(url)?.[1];
  const storedResult =
    method === "get" && resultId !== undefined
      ? readStoredResults()[decodeURIComponent(resultId)]
      : undefined;

  if (storedResult) {
    const response = toResultResponse(storedResult);

    return response
      ? respond(config, HttpStatusCode.Ok, response)
      : respond(config, HttpStatusCode.InternalServerError);
  }

  return networkAdapter(config);
};
