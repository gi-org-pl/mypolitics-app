import { type AxiosAdapter, AxiosError } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { apiClient } from "./apiClient";
import { getHeroQuizSlug } from "./getHeroQuizSlug";

const createListed = (id: string, solved: number) => ({
  id,
  title: id,
  tags: ["hero", "listing"],
  slugs: [`${id}-slug`],
  project: { id: `${id}-project`, totalSolvedSurveys: solved },
});

const realAdapter = apiClient.defaults.adapter;
const adapter = vi.fn<AxiosAdapter>();

describe("getHeroQuizSlug()", () => {
  beforeEach(() => {
    adapter.mockReset();
    apiClient.defaults.adapter = adapter;
  });

  afterAll(() => {
    apiClient.defaults.adapter = realAdapter;
  });

  describe("given quizzes tagged for the hero", () => {
    it("is the slug of the most popular one, read with one request", async () => {
      adapter.mockImplementation(
        createApiReply(200, [createListed("a", 1), createListed("b", 2)]),
      );

      await expect(getHeroQuizSlug("pl")).resolves.toBe("b-slug");
      expect(adapter).toHaveBeenCalledTimes(1);
      expect(adapter.mock.calls[0][0].params).toEqual({
        tags: "hero",
        lang: "pl",
      });
    });
  });

  describe("given no quiz tagged for the hero", () => {
    it("is nothing", async () => {
      adapter.mockImplementation(createApiReply(200, []));

      await expect(getHeroQuizSlug("pl")).resolves.toBeUndefined();
    });
  });

  describe("given an API that does not give the list", () => {
    it.each<[string, AxiosAdapter]>([
      ["no answer in time", createApiError(AxiosError.ETIMEDOUT)],
      ["429", createApiReply(429)],
      ["503", createApiReply(503)],
      ["a page instead of a list", createApiReply(200, "<html></html>")],
    ])("rejects on %s", async (_, reply) => {
      adapter.mockImplementation(reply);

      await expect(getHeroQuizSlug("pl")).rejects.toBeDefined();
    });
  });
});
