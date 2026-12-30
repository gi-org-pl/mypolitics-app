import { type AxiosAdapter, AxiosError } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { QUIZ_LIST_DETAILS_TIMEOUT_MS } from "@/constants/quiz-list";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import quizList from "@/utils/vitest/quiz-list.json";

import { apiClient } from "./apiClient";
import { getQuizListDetails } from "./getQuizListDetails";

const realAdapter = apiClient.defaults.adapter;
const adapter = vi.fn<AxiosAdapter>();

const SECTIONS_URL = /\/result-sections$/;

// The quiz and its modules are two requests: each gets its own reply.
const reply =
  (survey: AxiosAdapter, sections: AxiosAdapter): AxiosAdapter =>
  (config) =>
    SECTIONS_URL.test(config.url ?? "") ? sections(config) : survey(config);

describe("getQuizListDetails()", () => {
  beforeEach(() => {
    adapter.mockReset();
    apiClient.defaults.adapter = adapter;
  });

  afterAll(() => {
    apiClient.defaults.adapter = realAdapter;
  });

  describe("given a quiz of the API", () => {
    it("reads what the list leaves out", async () => {
      adapter.mockImplementation(
        createApiReply(200, {
          averageFinishTime: 5,
          createdAt: "2026-12-21T10:00:00.000Z",
          orientations: [],
          logoUrl: "https://example.test/logo.svg",
        }),
      );

      await expect(getQuizListDetails("a/b", "pl")).resolves.toEqual({
        averageFinishTime: 5,
        createdAt: "2026-12-21T10:00:00.000Z",
        orientations: [],
        logoUrl: "https://example.test/logo.svg",
      });
      expect(adapter.mock.calls[0][0]).toMatchObject({
        url: "/v1/survey/a%2Fb",
        params: { lang: "pl" },
        timeout: QUIZ_LIST_DETAILS_TIMEOUT_MS,
      });
    });

    it("marks a quiz without a day as read", async () => {
      adapter.mockImplementation(createApiReply(200, {}));

      await expect(getQuizListDetails("a", "pl")).resolves.toEqual({
        createdAt: null,
      });
    });
  });

  describe("given a quiz that is not written in the language", () => {
    it("asks for it once more without one", async () => {
      const survey = vi
        .fn<AxiosAdapter>()
        .mockImplementationOnce(createApiReply(400, {}))
        .mockImplementationOnce(createApiReply(200, { averageFinishTime: 5 }));

      adapter.mockImplementation(reply(survey, createApiReply(200, [])));

      await expect(getQuizListDetails("a", "en")).resolves.toMatchObject({
        averageFinishTime: 5,
      });

      expect(survey.mock.calls[1][0].params).toBeUndefined();
      expect(survey.mock.calls[1][0].timeout).toBe(
        QUIZ_LIST_DETAILS_TIMEOUT_MS,
      );
    });
  });

  describe("given the result modules of the quiz", () => {
    const orientations = [
      { id: "o1", type: "PARTY", generalName: "Jedna" },
      { id: "o2", type: "PARTY", generalName: "Druga" },
    ];
    const module = (title: string) => [
      {
        id: "e7a3dbe2-b263-444a-b686-f7c801c17879",
        type: "horizontal_bar",
        position: 0,
        orientationIds: ["o1", "o2"],
        copies: [{ key: "title", value: title }],
      },
    ];

    it("reads the kinds of result from them, in Polish, in the same go as the quiz", async () => {
      adapter.mockImplementation(
        reply(
          createApiReply(200, { orientations }),
          createApiReply(200, module("Kandydaci")),
        ),
      );

      await expect(getQuizListDetails("a", "en")).resolves.toMatchObject({
        resultKinds: ["candidate"],
      });

      const sections = adapter.mock.calls
        .map(([config]) => config)
        .find(({ url }) => SECTIONS_URL.test(url ?? ""));

      expect(sections).toMatchObject({
        url: "/v1/survey/a/result-sections",
        params: { lang: "pl" },
        timeout: QUIZ_LIST_DETAILS_TIMEOUT_MS,
      });
    });

    it("reads the kinds from the modules the app keeps for the identity quiz when its sections cannot be read", async () => {
      const identity = quizList.find(({ slugs }) => slugs.includes("qt-2025"));

      adapter.mockImplementation(
        reply(
          createApiReply(200, identity),
          createApiError(AxiosError.ERR_NETWORK),
        ),
      );

      await expect(
        getQuizListDetails(identity?.id ?? "", "pl"),
      ).resolves.toMatchObject({
        resultKinds: ["identity", "ideology", "party"],
      });
    });

    it("leaves the kinds to its orientations when the modules cannot be read", async () => {
      adapter.mockImplementation(
        reply(
          createApiReply(200, { orientations }),
          createApiError(AxiosError.ERR_NETWORK),
        ),
      );

      const details = await getQuizListDetails("a", "pl");

      expect(details).not.toHaveProperty("resultKinds");
    });

    it("leaves the kinds to its orientations when it has no module to go by", async () => {
      adapter.mockImplementation(
        reply(createApiReply(200, { orientations }), createApiReply(200, [])),
      );

      expect(await getQuizListDetails("a", "pl")).not.toHaveProperty(
        "resultKinds",
      );
    });
  });

  describe("given a quiz that cannot be read", () => {
    it.each([
      ["no reply", createApiError(AxiosError.ERR_NETWORK)],
      ["no reply in time", createApiError(AxiosError.ECONNABORTED)],
      ["refused twice", createApiReply(400, {})],
      ["no quiz", createApiReply(200, "<!doctype html>")],
    ])("gives nothing (%s)", async (_, reply) => {
      adapter.mockImplementation(reply);

      await expect(getQuizListDetails("a", "pl")).resolves.toBeUndefined();
    });
  });
});
