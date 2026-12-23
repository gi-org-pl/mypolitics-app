import axios, { type AxiosAdapter, AxiosError } from "axios";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";

import { apiClient } from "./apiClient";
import { getRequiredQuizCatalogue } from "./getRequiredQuizCatalogue";

const toListed = (slug: string) => ({
  id: `id-${slug}`,
  title: slug,
  questionCount: 12,
  tags: ["listing"],
  slugs: [slug],
  project: { id: `project-${slug}` },
  orientations: [],
  createdAt: "2026-12-21T10:00:00.000Z",
});
const FIRST = toListed("first");
const SECOND = toListed("second");
const PREPARED = toListed("prepared");

const realAdapter = apiClient.defaults.adapter;
const networkAdapter = axios.defaults.adapter;

const listOf = (...items: unknown[]) =>
  routeRequests({ "GET /v1/survey": createApiReply(200, items) });

// `network` is the API itself; `client` is what the app is answered with,
// which the mocks of quizzes may stand in.
const answerWith = (network: AxiosAdapter, client = network) => {
  axios.defaults.adapter = network;
  apiClient.defaults.adapter = client;
};

const readSlugs = async (minimum: number) =>
  (await getRequiredQuizCatalogue(minimum, "pl")).map(({ slug }) => slug);

describe("getRequiredQuizCatalogue()", () => {
  const warn = vi.spyOn(console, "warn");

  beforeEach(() => {
    warn.mockReset();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    apiClient.defaults.adapter = realAdapter;
    axios.defaults.adapter = networkAdapter;
  });

  describe("given an API that lists as many quizzes as needed", () => {
    it("gives the list of the app, with the mocked quizzes in it", async () => {
      answerWith(listOf(FIRST, SECOND), listOf(FIRST, SECOND, PREPARED));

      await expect(readSlugs(2)).resolves.toEqual([
        "first",
        "second",
        "prepared",
      ]);
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given an API that lists fewer, with mocks that fill the list", () => {
    it.each([
      ["an empty list", listOf()],
      ["a shorter list", listOf(FIRST)],
    ])("rejects (%s)", async (_, network) => {
      answerWith(network, listOf(FIRST, SECOND, PREPARED));

      await expect(readSlugs(2)).rejects.toThrow("the build needs 2");
    });
  });

  describe("given an API that does not give a list, with mocks that do", () => {
    it.each([
      ["no reply", createApiError(AxiosError.ERR_NETWORK)],
      ["something else", createApiReply(200, "<!doctype html>")],
    ])("rejects (%s)", async (_, network) => {
      answerWith(network, listOf(FIRST, SECOND, PREPARED));

      await expect(readSlugs(1)).rejects.toBeDefined();
    });
  });

  describe("given an API that fails between the two readings", () => {
    it("rejects and names the quiz that is lost", async () => {
      answerWith(listOf(FIRST, SECOND), listOf(FIRST, PREPARED));

      await expect(readSlugs(2)).rejects.toThrow("lost second");
    });
  });

  describe("given a quiz whose details cannot be read", () => {
    it("keeps it in the list and names it", async () => {
      answerWith(listOf(FIRST, { ...SECOND, createdAt: undefined }));

      await expect(readSlugs(2)).resolves.toEqual(["first", "second"]);
      expect(warn).toHaveBeenCalledExactlyOnceWith(
        expect.stringMatching(/: second$/),
      );
    });
  });

  describe("given a build that is not to ask the API", () => {
    it("counts the quizzes the build has", async () => {
      vi.stubEnv("VITE_QUIZ_LIST_OFFLINE", "true");
      answerWith(
        createApiError(AxiosError.ERR_NETWORK),
        listOf(FIRST, PREPARED),
      );

      await expect(readSlugs(2)).resolves.toEqual(["first", "prepared"]);
    });
  });
});
