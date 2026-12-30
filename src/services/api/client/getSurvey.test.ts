import { type AxiosAdapter, AxiosError } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { API_TIMEOUT_MS, DEFAULT_API_URL } from "@/constants/api";
import { OWN_RECORD_IDS } from "@/services/api/temporary-quiz-data/result-modules.fixtures";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { SurveyLoadStatus } from "@/types/survey";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeResultSections } from "@/utils/vitest/api/routeResultSections";
import { apiClient } from "./apiClient";
import { getSurvey } from "./getSurvey";

const SURVEY_ID = "60beb898-a4e4-4160-88c4-07a9931ab499";
const SURVEY_URL = `/v1/survey/${SURVEY_ID}`;

const surveyResponse = {
  id: SURVEY_ID,
  projectId: "5ab50822-e95e-4c7c-a1d6-14aceb68f108",
  title: "myPolitics Quiz Tożsamościowy",
  type: "OFFICIAL",
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  questions: [
    {
      id: "q1",
      text: "Stwierdzenie.",
      status: "LIVE",
      possibleAnswers: [{ id: "a1", text: "Tak", weight: 2 }],
    },
  ],
};

// The adapter of the quiz, and the one of its result sections, which are
// asked for at the same time.
const adapter = vi.fn<AxiosAdapter>();
const sectionsAdapter = vi.fn<AxiosAdapter>();
const defaultAdapter = apiClient.defaults.adapter;

const getRequests = (): unknown[] =>
  adapter.mock.calls.map(([{ method, baseURL, url, params }]) => ({
    method,
    baseURL,
    url,
    params,
  }));

describe("getSurvey()", () => {
  beforeEach(() => {
    adapter.mockReset();
    sectionsAdapter.mockReset();
    sectionsAdapter.mockImplementation(createApiReply(200, []));
    apiClient.defaults.adapter = routeResultSections(adapter, sectionsAdapter);
  });

  afterAll(() => {
    apiClient.defaults.adapter = defaultAdapter;
  });

  describe("when called", () => {
    it("asks for the quiz in the given language", async () => {
      adapter.mockImplementationOnce(createApiReply(200, surveyResponse));

      await getSurvey(SURVEY_ID, "pl");

      expect(getRequests()).toEqual([
        {
          method: "get",
          baseURL: DEFAULT_API_URL,
          url: SURVEY_URL,
          params: { lang: "pl" },
        },
      ]);
    });

    it.each(["READY_FOR_REVIEW", "BACK_FOR_FIXES", "REMOVED"])(
      "reads a quiz that is not public (%s) without a session",
      async (status) => {
        adapter.mockImplementationOnce(
          createApiReply(200, { ...surveyResponse, status }),
        );

        const { status: loaded } = await getSurvey(SURVEY_ID, "pl");

        expect(loaded).toBe(SurveyLoadStatus.Ready);
        expect(adapter.mock.calls[0][0].withCredentials).toBeFalsy();
      },
    );

    it("asks for nothing at an address that can name no quiz", async () => {
      for (const address of ["../result/a b?lang=en", "all", "review-queue"]) {
        await expect(getSurvey(address, "pl")).resolves.toEqual({
          status: SurveyLoadStatus.NotFound,
        });
      }

      expect(adapter).not.toHaveBeenCalled();
      expect(sectionsAdapter).not.toHaveBeenCalled();
    });

    it("gives the request 30 seconds, or the shorter limit of the caller", async () => {
      adapter.mockImplementation(createApiReply(200, surveyResponse));

      await getSurvey(SURVEY_ID, "pl");
      await getSurvey(SURVEY_ID, "pl", { timeoutMs: 5000 });

      expect(adapter.mock.calls.map(([{ timeout }]) => timeout)).toEqual([
        API_TIMEOUT_MS,
        5000,
      ]);
    });

    it("never gives the request more than 30 seconds", async () => {
      adapter.mockImplementation(createApiReply(200, surveyResponse));

      await getSurvey(SURVEY_ID, "pl", { timeoutMs: 60_000 });
      await getSurvey(SURVEY_ID, "pl", { timeoutMs: 0 });

      expect(adapter.mock.calls.map(([{ timeout }]) => timeout)).toEqual([
        API_TIMEOUT_MS,
        1,
      ]);
    });
  });

  describe("given a quiz", () => {
    it("resolves ready with the quiz as read", async () => {
      adapter.mockImplementationOnce(createApiReply(200, surveyResponse));

      const result = await getSurvey(SURVEY_ID, "pl");

      expect(result).toEqual(readSurvey(surveyResponse, [], SURVEY_ID, "pl"));
      expect(result).toMatchObject({
        status: SurveyLoadStatus.Ready,
        survey: {
          id: SURVEY_ID,
          name: "myPolitics Quiz Tożsamościowy",
          isOfficial: true,
          questions: [{ id: "q1", text: "Stwierdzenie." }],
        },
      });
    });

    it.each([
      ["pl", ["Ideologie", "Tożsamość", "Partie"]],
      ["en", ["Ideologies", "Identity", "Parties"]],
    ])(
      "holds the app's own result modules of a quiz the API sends none for, in the language asked for: %s",
      async (language, titles) => {
        adapter.mockImplementationOnce(createApiReply(200, surveyResponse));

        const result = await getSurvey(SURVEY_ID, language);

        expect(result).toEqual(
          readSurvey(surveyResponse, [], SURVEY_ID, language),
        );
        expect(result).toMatchObject({
          survey: {
            resultModules: [
              { id: OWN_RECORD_IDS.identityHeader },
              { copies: { title: titles[0] } },
              { copies: { title: titles[1] } },
              { id: OWN_RECORD_IDS.identityCompass },
              { copies: { title: titles[2] } },
            ],
          },
        });
      },
    );

    it("uses the identifier it was asked for by, not the one of the reply", async () => {
      adapter.mockImplementationOnce(
        createApiReply(200, { ...surveyResponse, id: "another-identifier" }),
      );

      expect(await getSurvey(SURVEY_ID, "pl")).toMatchObject({
        survey: { id: SURVEY_ID },
      });
    });

    it("does not ask again", async () => {
      adapter.mockImplementationOnce(createApiReply(200, surveyResponse));

      await getSurvey(SURVEY_ID, "pl");

      expect(adapter).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a slug", () => {
    it("asks for the quiz by its slug, then for the modules of the quiz it names, and knows the quiz by its identifier", async () => {
      adapter.mockImplementationOnce(
        createApiReply(200, { ...surveyResponse, slugs: ["tozsamosc"] }),
      );

      const result = await getSurvey("tozsamosc", "pl");

      expect(getRequests()).toEqual([
        {
          method: "get",
          baseURL: DEFAULT_API_URL,
          url: "/v1/survey/tozsamosc",
          params: { lang: "pl" },
        },
      ]);
      expect(sectionsAdapter.mock.calls[0][0].url).toBe(
        `${SURVEY_URL}/result-sections`,
      );
      expect(result).toMatchObject({
        status: SurveyLoadStatus.Ready,
        survey: { id: SURVEY_ID, slugs: ["tozsamosc"] },
      });
    });

    it("fails when the reply names no quiz", async () => {
      const { id: _, ...unnamed } = surveyResponse;

      adapter.mockImplementationOnce(createApiReply(200, unnamed));

      await expect(getSurvey("tozsamosc", "pl")).resolves.toEqual({
        status: SurveyLoadStatus.Failed,
      });
      expect(sectionsAdapter).not.toHaveBeenCalled();
    });

    it("is not found when no published quiz has it", async () => {
      adapter.mockImplementationOnce(createApiReply(404));

      await expect(getSurvey("nie-ma-takiego", "pl")).resolves.toEqual({
        status: SurveyLoadStatus.NotFound,
      });
      expect(sectionsAdapter).not.toHaveBeenCalled();
    });
  });

  describe("given a refusal while a language was named", () => {
    it.each([400, 403, 422])(
      "asks once more without a language after a %i",
      async (status) => {
        adapter
          .mockImplementationOnce(createApiReply(status))
          .mockImplementationOnce(createApiReply(200, surveyResponse));

        await getSurvey(SURVEY_ID, "en");

        expect(getRequests()).toEqual([
          {
            method: "get",
            baseURL: DEFAULT_API_URL,
            url: SURVEY_URL,
            params: { lang: "en" },
          },
          {
            method: "get",
            baseURL: DEFAULT_API_URL,
            url: SURVEY_URL,
            params: undefined,
          },
        ]);
      },
    );

    it("resolves ready with the quiz in its default language", async () => {
      adapter
        .mockImplementationOnce(
          createApiReply(400, {
            message: "Requested language is not supported for this survey.",
          }),
        )
        .mockImplementationOnce(createApiReply(200, surveyResponse));

      expect(await getSurvey(SURVEY_ID, "en")).toEqual(
        readSurvey(surveyResponse, [], SURVEY_ID, "en"),
      );
    });

    it("holds the app's own result modules in the language asked for, though the quiz is in its default one", async () => {
      adapter
        .mockImplementationOnce(createApiReply(400))
        .mockImplementationOnce(createApiReply(200, surveyResponse));

      expect(await getSurvey(SURVEY_ID, "en")).toMatchObject({
        survey: {
          resultModules: [
            { id: OWN_RECORD_IDS.identityHeader },
            {
              id: OWN_RECORD_IDS.identityIdeologies,
              copies: { title: "Ideologies" },
            },
            {
              id: OWN_RECORD_IDS.identityArchetype,
              copies: { title: "Identity" },
            },
            { id: OWN_RECORD_IDS.identityCompass },
            {
              id: OWN_RECORD_IDS.identityParties,
              copies: { title: "Parties" },
            },
          ],
        },
      });
    });

    it("resolves failed when the second request is refused too", async () => {
      adapter.mockImplementation(createApiReply(400));

      expect(await getSurvey(SURVEY_ID, "en")).toEqual({
        status: SurveyLoadStatus.Failed,
      });
      expect(adapter).toHaveBeenCalledTimes(2);
    });

    it("resolves not-found when the second request says the quiz does not exist", async () => {
      adapter
        .mockImplementationOnce(createApiReply(400))
        .mockImplementationOnce(createApiReply(404));

      expect(await getSurvey(SURVEY_ID, "en")).toEqual({
        status: SurveyLoadStatus.NotFound,
      });
      expect(adapter).toHaveBeenCalledTimes(2);
    });

    it.each([
      ["no connection", createApiError(AxiosError.ERR_NETWORK)],
      ["no reply in time", createApiError(AxiosError.ETIMEDOUT)],
      ["a server error", createApiReply(500)],
    ])(
      "resolves failed when the second request ends with %s",
      async (_, reply) => {
        adapter
          .mockImplementationOnce(createApiReply(400))
          .mockImplementationOnce(reply);

        expect(await getSurvey(SURVEY_ID, "en")).toEqual({
          status: SurveyLoadStatus.Failed,
        });
        expect(adapter).toHaveBeenCalledTimes(2);
      },
    );

    it("gives the second request the signal and the time limit of the first", async () => {
      const { signal } = new AbortController();

      adapter
        .mockImplementationOnce(createApiReply(400))
        .mockImplementationOnce(createApiReply(200, surveyResponse));

      await getSurvey(SURVEY_ID, "en", { signal, timeoutMs: 5000 });

      expect(
        adapter.mock.calls.map(([config]) => [config.signal, config.timeout]),
      ).toEqual([
        [signal, 5000],
        [signal, 5000],
      ]);
    });
  });

  describe("given the result sections of the quiz", () => {
    const sectionsUrl = `${SURVEY_URL}/result-sections`;
    const sections = [
      {
        id: "e7a3dbe2-b263-444a-b686-f7c801c17879",
        type: "multi_axis",
        position: 0,
        copies: [{ key: "title", value: "Osie z API" }],
      },
    ];

    it("asks for them at the same time as for the quiz, in the same language, with the same signal and time limit", async () => {
      const { signal } = new AbortController();
      let askForSections = () => {};
      const sectionsAsked = new Promise<void>((resolve) => {
        askForSections = resolve;
      });

      // The quiz is answered only once its sections were asked for.
      adapter.mockImplementationOnce(async (config) => {
        await sectionsAsked;

        return createApiReply(200, surveyResponse)(config);
      });
      sectionsAdapter.mockImplementationOnce((config) => {
        askForSections();

        return createApiReply(200, [])(config);
      });

      await getSurvey(SURVEY_ID, "pl", { signal, timeoutMs: 5000 });

      expect(
        sectionsAdapter.mock.calls.map(([{ url, params, signal, timeout }]) => [
          url,
          params,
          signal,
          timeout,
        ]),
      ).toEqual([[sectionsUrl, { lang: "pl" }, signal, 5000]]);
    });

    it("reads the modules the API sends in place of the app's own list", async () => {
      adapter.mockImplementationOnce(createApiReply(200, surveyResponse));
      sectionsAdapter.mockImplementationOnce(createApiReply(200, sections));

      const result = await getSurvey(SURVEY_ID, "pl");

      expect(result).toEqual(
        readSurvey(surveyResponse, sections, SURVEY_ID, "pl"),
      );
      expect(result).toMatchObject({
        survey: { resultModules: [{ copies: { title: "Osie z API" } }] },
      });
    });

    it("asks for them once more without a language when the language is refused", async () => {
      adapter.mockImplementationOnce(createApiReply(200, surveyResponse));
      sectionsAdapter
        .mockImplementationOnce(createApiReply(400))
        .mockImplementationOnce(createApiReply(200, sections));

      expect(await getSurvey(SURVEY_ID, "en")).toMatchObject({
        survey: { resultModules: [{ copies: { title: "Osie z API" } }] },
      });
      expect(sectionsAdapter.mock.calls.map(([{ params }]) => params)).toEqual([
        { lang: "en" },
        undefined,
      ]);
    });

    it.each([
      ["no connection", createApiError(AxiosError.ERR_NETWORK)],
      ["a server error", createApiReply(500)],
      ["a reply that is not a list", createApiReply(200, { id: "a" })],
    ])("reads the quiz with the app's own list after %s", async (_, reply) => {
      adapter.mockImplementationOnce(createApiReply(200, surveyResponse));
      sectionsAdapter.mockImplementation(reply);

      expect(await getSurvey(SURVEY_ID, "pl")).toEqual(
        readSurvey(surveyResponse, undefined, SURVEY_ID, "pl"),
      );
    });

    describe("for a quiz the app keeps no list for", () => {
      const OTHER_SURVEY_ID = "96032c50-f243-4d2c-86a5-9088dd077417";
      const otherVersion = { ...surveyResponse, id: OTHER_SURVEY_ID };

      it.each([
        ["no connection", createApiError(AxiosError.ERR_NETWORK)],
        ["a server error", createApiReply(500)],
      ])(
        "resolves failed after %s, so that the taker can retry: no modules only because a request failed",
        async (_, reply) => {
          adapter.mockImplementationOnce(createApiReply(200, otherVersion));
          sectionsAdapter.mockImplementation(reply);

          expect(await getSurvey(OTHER_SURVEY_ID, "pl")).toEqual({
            status: SurveyLoadStatus.Failed,
          });
        },
      );

      it("resolves ready without modules when the sections reply is empty", async () => {
        adapter.mockImplementationOnce(createApiReply(200, otherVersion));
        sectionsAdapter.mockImplementationOnce(createApiReply(200, []));

        expect(await getSurvey(OTHER_SURVEY_ID, "pl")).toMatchObject({
          status: SurveyLoadStatus.Ready,
          survey: { resultModules: [] },
        });
      });
    });

    it("resolves not-found when the quiz is not found, whatever the sections", async () => {
      adapter.mockImplementationOnce(createApiReply(404));
      sectionsAdapter.mockImplementationOnce(createApiReply(200, sections));

      expect(await getSurvey(SURVEY_ID, "pl")).toEqual({
        status: SurveyLoadStatus.NotFound,
      });
    });
  });

  describe("given a 404", () => {
    it("resolves not-found", async () => {
      adapter.mockImplementationOnce(
        createApiReply(404, { message: "Survey with given ID not found." }),
      );

      expect(await getSurvey(SURVEY_ID, "pl")).toEqual({
        status: SurveyLoadStatus.NotFound,
      });
    });

    it("does not ask again", async () => {
      adapter.mockImplementation(createApiReply(404));

      await getSurvey(SURVEY_ID, "pl");

      expect(adapter).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no connection, no reply in time or a server error", () => {
    const replies: [string, AxiosAdapter][] = [
      ["no connection", createApiError(AxiosError.ERR_NETWORK)],
      ["no reply in time", createApiError(AxiosError.ETIMEDOUT)],
      ["a 500", createApiReply(500)],
      ["a 503", createApiReply(503)],
    ];

    it.each(replies)("resolves failed for %s", async (_, reply) => {
      adapter.mockImplementation(reply);

      expect(await getSurvey(SURVEY_ID, "pl")).toEqual({
        status: SurveyLoadStatus.Failed,
      });
    });

    it.each(replies)("does not ask again after %s", async (_, reply) => {
      adapter.mockImplementation(reply);

      await getSurvey(SURVEY_ID, "pl");

      expect(adapter).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a reply that is not a quiz", () => {
    it.each([
      [undefined],
      [null],
      [""],
      ["<html><body>Sign in to the network</body></html>"],
      [[]],
      [{}],
      [{ title: "Quiz" }],
      [{ questions: "questions" }],
    ])("resolves failed for %j", async (data) => {
      adapter.mockImplementationOnce(createApiReply(200, data));

      expect(await getSurvey(SURVEY_ID, "pl")).toEqual({
        status: SurveyLoadStatus.Failed,
      });
      expect(adapter).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a quiz with no question left", () => {
    it("resolves not-found", async () => {
      adapter.mockImplementationOnce(
        createApiReply(200, {
          ...surveyResponse,
          questions: [{ ...surveyResponse.questions[0], status: "DRAFT" }],
        }),
      );

      expect(await getSurvey(SURVEY_ID, "pl")).toEqual({
        status: SurveyLoadStatus.NotFound,
      });
      expect(adapter).toHaveBeenCalledTimes(1);
    });
  });

  describe("when cancelled", () => {
    it("resolves failed without throwing", async () => {
      const controller = new AbortController();

      adapter.mockImplementationOnce((config) => {
        controller.abort();

        return createApiReply(200, surveyResponse)(config);
      });

      await expect(
        getSurvey(SURVEY_ID, "pl", { signal: controller.signal }),
      ).resolves.toEqual({ status: SurveyLoadStatus.Failed });
    });

    it("resolves failed without a request when it was cancelled before", async () => {
      await expect(
        getSurvey(SURVEY_ID, "pl", { signal: AbortSignal.abort() }),
      ).resolves.toEqual({ status: SurveyLoadStatus.Failed });
      expect(adapter).not.toHaveBeenCalled();
      expect(sectionsAdapter).not.toHaveBeenCalled();
    });

    it("does not ask once more when it was cancelled after a refusal", async () => {
      const controller = new AbortController();

      adapter.mockImplementationOnce((config) => {
        controller.abort();

        return createApiReply(400)(config);
      });

      await expect(
        getSurvey(SURVEY_ID, "en", { signal: controller.signal }),
      ).resolves.toEqual({ status: SurveyLoadStatus.Failed });
      expect(adapter).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a request that throws something unexpected", () => {
    it("resolves failed without throwing", async () => {
      adapter.mockRejectedValueOnce(new TypeError("Unexpected"));

      await expect(getSurvey(SURVEY_ID, "pl")).resolves.toEqual({
        status: SurveyLoadStatus.Failed,
      });
    });
  });

  describe("privacy", () => {
    it("writes nothing to the console, whatever the outcome", async () => {
      const methods = ["log", "info", "warn", "error", "debug"] as const;
      const spies = methods.map((method) =>
        vi.spyOn(console, method).mockImplementation(() => undefined),
      );

      const replies = [
        createApiReply(200, surveyResponse),
        createApiReply(404),
        createApiReply(500),
        createApiError(AxiosError.ERR_NETWORK),
        createApiReply(200, "<html></html>"),
      ];

      for (const reply of replies) {
        adapter.mockImplementationOnce(reply);

        await getSurvey(SURVEY_ID, "pl");
      }

      expect(adapter).toHaveBeenCalledTimes(replies.length);

      for (const spy of spies) {
        expect(spy).not.toHaveBeenCalled();
      }

      vi.restoreAllMocks();
    });
  });
});
