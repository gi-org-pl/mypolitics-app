import {
  type AxiosAdapter,
  AxiosError,
  AxiosHeaders,
  type InternalAxiosRequestConfig,
} from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { withMockQuizList } from "./withMockQuizList";

const LISTED = {
  id: "s-listed",
  tags: ["listing", "politics"],
  slugs: ["listed"],
  project: { id: "p-listed" },
};
const EDU = {
  id: "s-edu",
  tags: ["edu-partner"],
  slugs: ["edu"],
  project: { id: "p-edu" },
};

const request = (
  config: Partial<InternalAxiosRequestConfig> = {},
): InternalAxiosRequestConfig => ({
  headers: new AxiosHeaders(),
  method: "get",
  url: "/v1/survey",
  params: { tags: "listing,edu-partner", lang: "pl" },
  ...config,
});

const setup = (adapter: AxiosAdapter, isOffline = false) => {
  const real = vi.fn(adapter);
  const mocked = withMockQuizList(real, [LISTED, EDU], { isOffline });

  return {
    real,
    readIds: async (config?: Partial<InternalAxiosRequestConfig>) =>
      JSON.parse((await mocked(request(config))).data).map(
        ({ id }: { id: string }) => id,
      ),
    mocked,
  };
};

describe("withMockQuizList", () => {
  describe("given an API without the prepared quizzes", () => {
    it("adds those with any of the tags after the quizzes of the API", async () => {
      const own = { ...LISTED, id: "new", slugs: [], project: { id: "p-new" } };
      const { readIds } = setup(createApiReply(200, [own]));

      expect(await readIds()).toEqual(["new", "s-listed", "s-edu"]);
      expect(await readIds({ params: { tags: "edu-partner" } })).toEqual([
        "new",
        "s-edu",
      ]);
    });
  });

  describe("given a prepared quiz that is in the API's list", () => {
    it("leaves the API's one alone, known by its slug or its project", async () => {
      const bySlug = { ...LISTED, id: "api", project: { id: "p-other" } };
      const byProject = { ...EDU, id: "api-edu", slugs: [] };
      const { readIds } = setup(createApiReply(200, [bySlug, byProject]));

      expect(await readIds()).toEqual(["api", "api-edu"]);
    });

    it("reads a reply that is still text, and an item without its keys", async () => {
      const { readIds } = setup(
        createApiReply(200, JSON.stringify([LISTED, { id: "bare" }])),
      );

      expect(await readIds()).toEqual(["s-listed", "bare", "s-edu"]);
    });
  });

  describe("given a prepared quiz that is the hero", () => {
    const hero = { ...LISTED, tags: ["hero", "listing"] };
    const own = { ...hero, id: "new", slugs: [], project: { id: "p-new" } };

    const readItems = async (listed: unknown[], tags: string) => {
      const mocked = withMockQuizList(createApiReply(200, listed), [hero], {
        isOffline: false,
      });

      return JSON.parse((await mocked(request({ params: { tags } }))).data);
    };

    it("is no hero next to that of the API, and stays in the other lists", async () => {
      expect(await readItems([own], "hero")).toEqual([own]);
      expect(await readItems([own], "hero,listing")).toEqual([
        own,
        { ...hero, tags: ["listing"] },
      ]);
    });

    it("is the hero when the API has none", async () => {
      const other = { ...own, tags: ["listing"] };

      expect(await readItems([], "hero")).toEqual([hero]);
      expect(await readItems([other], "hero,listing")).toEqual([other, hero]);
    });
  });

  describe("given an API that does not answer with a list", () => {
    it.each([
      ["an error", createApiError(AxiosError.ERR_NETWORK)],
      ["something else", createApiReply(200, { items: [] })],
      ["text that is no JSON", createApiReply(200, "<!doctype html>")],
    ])("answers with the prepared quizzes (%s)", async (_, adapter) => {
      expect(await setup(adapter).readIds()).toEqual(["s-listed", "s-edu"]);
    });
  });

  describe("given a build that is not to ask the API", () => {
    it("answers with the prepared quizzes alone", async () => {
      const { real, readIds } = setup(createApiReply(200, [EDU]), true);

      expect(await readIds()).toEqual(["s-listed", "s-edu"]);
      expect(real).not.toHaveBeenCalled();
    });
  });

  describe("given any other request", () => {
    it.each([
      { url: "/v1/survey/s-listed" },
      { method: "post" },
      { params: { lang: "pl" } },
      { params: undefined },
    ])("hands it on (%o)", async (config) => {
      const { real, mocked } = setup(createApiReply(200, "as it is"), true);

      await expect(mocked(request(config))).resolves.toMatchObject({
        data: "as it is",
      });
      expect(real).toHaveBeenCalledTimes(1);
    });

    it("asks for the list without a method too", async () => {
      expect(
        await setup(createApiReply(200, [])).readIds({ method: undefined }),
      ).toEqual(["s-listed", "s-edu"]);
    });
  });
});
