import { type AxiosAdapter, HttpStatusCode } from "axios";

import {
  MOCK_ID_SUFFIXES,
  MOCK_RESULT_STORAGE_KEY_PREFIX,
} from "@/constants/quiz-mocks";
import { resultInputSchema } from "@/services/api/schemas/resultInput";
import type { MockedQuiz, MockedQuizSource } from "@/types/quiz-mock";
import type { TextStorage } from "@/types/storage";
import { safely } from "@/utils/function/safely";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";
import { withMemory } from "@/utils/storage/withMemory";

import { calculateMockResult } from "./calculateMockResult";
import { toMockedQuiz } from "./toMockedQuiz";
import { toMockId } from "./toMockId";
import { toMockReply } from "./toMockReply";
import { toMockRoute } from "./toMockRoute";

const UNREADABLE_QUIZ_REPLY = {
  statusCode: HttpStatusCode.InternalServerError,
  error: "Internal Server Error",
  message: "The mock of this quiz cannot be read",
};

// An adapter of the API client that answers, in the browser, the requests
// about the quizzes it is given - their project, their survey, its result
// sections and their results, as the API would answer them once each quiz's
// upload bundle is created and has its slug - and hands every other request
// to the real adapter. A quiz's bundle is loaded on the first request about
// it. A result
// is calculated when it is handed in, never reaches the API, and is kept in
// the storage of the browser shared by its tabs (or in memory, when the
// browser refuses it), so that a reload of the result page still finds it,
// and so does another tab of the same browser - the friend comparison of two
// results taken in two tabs. Another browser or device cannot: the result is
// not in the API.
export const createMockAdapter = (
  realAdapter: AxiosAdapter,
  quizzes: Readonly<Record<string, MockedQuizSource>>,
  storage: TextStorage = getSafeLocalStorage() ?? createMemoryStorage(),
): AxiosAdapter => {
  const sources = Object.entries(quizzes).map(([slug, source]) => ({
    ...source,
    slug,
  }));
  const bySlug = new Map(sources.map((source) => [source.slug, source]));
  const bySurveyId = new Map(
    sources.map((source) => [toMockId(source.legacySurveyId), source]),
  );
  const byProjectId = new Map(
    sources.map((source) => [
      toMockId(source.legacySurveyId, MOCK_ID_SUFFIXES.project),
      source,
    ]),
  );
  const loaded = new Map<string, Promise<MockedQuiz | undefined>>();
  const results = toJsonStorage<unknown>(withMemory(storage));

  // A quiz whose bundle cannot be read stays unreadable until the page is
  // loaded again: its bundle does not change in between.
  const load = (
    source: (typeof sources)[number],
  ): Promise<MockedQuiz | undefined> => {
    const quiz =
      loaded.get(source.slug) ??
      source
        .load()
        .then((bundle) =>
          toMockedQuiz(bundle, source.legacySurveyId, source.slug),
        )
        .catch(() => undefined);

    loaded.set(source.slug, quiz);

    return quiz;
  };

  return async (config) => {
    const route = toMockRoute(config);

    if (route?.kind === "result") {
      const result = results.getItem(MOCK_RESULT_STORAGE_KEY_PREFIX + route.id);

      return result === null
        ? realAdapter(config)
        : toMockReply(config, HttpStatusCode.Ok, result);
    }

    if (route?.kind === "create-result") {
      const body: unknown =
        typeof config.data === "string"
          ? safely(() => JSON.parse(config.data), undefined)
          : config.data;
      const { success, data: input } = resultInputSchema.safeParse(body);
      const source = success
        ? bySurveyId.get(input.surveyId.toLowerCase())
        : undefined;

      if (!success || !source) return realAdapter(config);

      const key =
        MOCK_RESULT_STORAGE_KEY_PREFIX + input.sessionId.toLowerCase();

      if (results.getItem(key) !== null) {
        return toMockReply(config, HttpStatusCode.Conflict, {
          statusCode: HttpStatusCode.Conflict,
          error: "Conflict",
          message: "Result with given session ID already exists",
        });
      }

      const quiz = await load(source);

      if (!quiz) {
        return toMockReply(
          config,
          HttpStatusCode.InternalServerError,
          UNREADABLE_QUIZ_REPLY,
        );
      }

      const result = calculateMockResult(input, quiz.survey);

      results.setItem(key, result);

      return toMockReply(config, HttpStatusCode.Created, result);
    }

    const source =
      route?.kind === "project"
        ? byProjectId.get(route.id)
        : route &&
          (bySurveyId.get(route.id) ??
            (route.kind === "survey" ? bySlug.get(route.id) : undefined));

    if (!route || !source) return realAdapter(config);

    const quiz = await load(source);

    if (!quiz) {
      return toMockReply(
        config,
        HttpStatusCode.InternalServerError,
        UNREADABLE_QUIZ_REPLY,
      );
    }

    if (route.kind === "project") {
      return toMockReply(config, HttpStatusCode.Ok, quiz.project);
    }

    const language: unknown = config.params?.lang;

    if (
      language !== undefined &&
      !quiz.survey.supportedLanguages.includes(String(language))
    ) {
      return toMockReply(config, HttpStatusCode.BadRequest, {
        statusCode: HttpStatusCode.BadRequest,
        error: "Bad Request",
        message: "Requested language is not supported for this survey.",
        context: { language, survey: quiz.surveyId },
      });
    }

    return toMockReply(
      config,
      HttpStatusCode.Ok,
      route.kind === "survey" ? quiz.survey : quiz.sections,
    );
  };
};
