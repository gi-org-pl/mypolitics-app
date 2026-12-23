import { type AxiosAdapter, AxiosError } from "axios";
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

const realAdapter = apiClient.defaults.adapter;

const listOf = (...items: unknown[]) =>
  routeRequests({ "GET /v1/survey": createApiReply(200, items) });

// The replies of the API to the readings of the list, in turn; the last one
// stands for every later reading.
const answerWith = (...replies: AxiosAdapter[]) => {
  let count = 0;

  apiClient.defaults.adapter = (config) =>
    replies[Math.min(count++, replies.length - 1)](config);
};

const readSlugs = async (minimum: number) =>
  (await getRequiredQuizCatalogue(minimum, "pl")).map(({ slug }) => slug);

describe("getRequiredQuizCatalogue()", () => {
  const warn = vi.spyOn(console, "warn");

  beforeEach(() => {
    warn.mockReset();
  });

  afterEach(() => {
    apiClient.defaults.adapter = realAdapter;
  });

  describe("given an API that lists as many quizzes as needed", () => {
    it("gives the list of the app", async () => {
      answerWith(listOf(FIRST, SECOND));

      await expect(readSlugs(2)).resolves.toEqual(["first", "second"]);
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given an API that lists fewer", () => {
    it.each([
      ["an empty list", listOf()],
      ["a shorter list", listOf(FIRST)],
    ])("rejects (%s)", async (_, reply) => {
      answerWith(reply);

      await expect(readSlugs(2)).rejects.toThrow("the build needs 2");
    });
  });

  describe("given an API that does not give a list", () => {
    it.each([
      ["no reply", createApiError(AxiosError.ERR_NETWORK)],
      ["something else", createApiReply(200, "<!doctype html>")],
    ])("rejects (%s)", async (_, reply) => {
      answerWith(reply);

      await expect(readSlugs(1)).rejects.toBeDefined();
    });
  });

  describe("given an API that fails between the two readings", () => {
    it("rejects and names the quiz that is lost", async () => {
      answerWith(listOf(FIRST, SECOND), listOf(FIRST));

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
});
