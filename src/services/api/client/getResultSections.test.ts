import { type AxiosAdapter, AxiosError } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { API_TIMEOUT_MS, DEFAULT_API_URL } from "@/constants/api";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { apiClient } from "./apiClient";
import { getResultSections } from "./getResultSections";

const SURVEY_ID = "60beb898-a4e4-4160-88c4-07a9931ab499";
const SECTIONS_URL = `/v1/survey/${SURVEY_ID}/result-sections`;

const sections = [
  {
    id: "4bb72cd7-4bb2-402e-b200-d8692b917a71",
    type: "header",
    position: 0,
    column: "start",
    orientationIds: [],
    axisIds: [],
    config: [{ key: "lowMatch", value: "named" }],
    copies: [{ key: "label.link", value: "Strona" }],
  },
];

const adapter = vi.fn<AxiosAdapter>();
const defaultAdapter = apiClient.defaults.adapter;

const getRequests = (): unknown[] =>
  adapter.mock.calls.map(([{ method, baseURL, url, params }]) => ({
    method,
    baseURL,
    url,
    params,
  }));

describe("getResultSections()", () => {
  beforeEach(() => {
    adapter.mockReset();
    apiClient.defaults.adapter = adapter;
  });

  afterAll(() => {
    apiClient.defaults.adapter = defaultAdapter;
  });

  describe("when called", () => {
    it("asks for the sections of the survey in the given language", async () => {
      adapter.mockImplementationOnce(createApiReply(200, sections));

      await getResultSections(SURVEY_ID, "pl");

      expect(getRequests()).toEqual([
        {
          method: "get",
          baseURL: DEFAULT_API_URL,
          url: SECTIONS_URL,
          params: { lang: "pl" },
        },
      ]);
    });

    it("answers with the reply as it came", async () => {
      adapter.mockImplementationOnce(createApiReply(200, sections));

      expect(await getResultSections(SURVEY_ID, "pl")).toEqual(sections);
    });

    it("keeps an identifier from changing the address", async () => {
      adapter.mockImplementationOnce(createApiReply(200, []));

      await getResultSections("../result/a b?lang=en", "pl");

      expect(adapter.mock.calls[0][0].url).toBe(
        "/v1/survey/..%2Fresult%2Fa%20b%3Flang%3Den/result-sections",
      );
    });

    it("gives the request 30 seconds, or the limit and the signal of the caller", async () => {
      const { signal } = new AbortController();

      adapter.mockImplementation(createApiReply(200, []));

      await getResultSections(SURVEY_ID, "pl");
      await getResultSections(SURVEY_ID, "pl", { signal, timeoutMs: 5000 });

      expect(
        adapter.mock.calls.map(([config]) => [config.signal, config.timeout]),
      ).toEqual([
        [undefined, API_TIMEOUT_MS],
        [signal, 5000],
      ]);
    });
  });

  describe("given a refusal of the language", () => {
    it.each([400, 403, 422])(
      "asks once more without a language after a %i, and answers with that reply",
      async (status) => {
        adapter
          .mockImplementationOnce(
            createApiReply(status, {
              message: "Requested language is not supported for this survey.",
            }),
          )
          .mockImplementationOnce(createApiReply(200, sections));

        expect(await getResultSections(SURVEY_ID, "en")).toEqual(sections);
        expect(getRequests()).toEqual([
          {
            method: "get",
            baseURL: DEFAULT_API_URL,
            url: SECTIONS_URL,
            params: { lang: "en" },
          },
          {
            method: "get",
            baseURL: DEFAULT_API_URL,
            url: SECTIONS_URL,
            params: undefined,
          },
        ]);
      },
    );

    it("answers with nothing when the second request fails too", async () => {
      adapter.mockImplementation(createApiReply(400));

      expect(await getResultSections(SURVEY_ID, "en")).toBeUndefined();
      expect(adapter).toHaveBeenCalledTimes(2);
    });
  });

  describe("given a request that fails", () => {
    it.each([
      ["no connection", createApiError(AxiosError.ERR_NETWORK)],
      ["no reply in time", createApiError(AxiosError.ETIMEDOUT)],
      ["a 404", createApiReply(404)],
      ["a 500", createApiReply(500)],
    ])(
      "answers with nothing for %s, and does not ask again",
      async (_, reply) => {
        adapter.mockImplementation(reply);

        expect(await getResultSections(SURVEY_ID, "pl")).toBeUndefined();
        expect(adapter).toHaveBeenCalledTimes(1);
      },
    );

    it("answers with nothing without a request when it was cancelled before", async () => {
      expect(
        await getResultSections(SURVEY_ID, "pl", {
          signal: AbortSignal.abort(),
        }),
      ).toBeUndefined();
      expect(adapter).not.toHaveBeenCalled();
    });
  });
});
