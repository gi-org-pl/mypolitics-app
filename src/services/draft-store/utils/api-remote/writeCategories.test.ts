import { describe, expect, it } from "vitest";

import type { ApiCategoryRequest } from "@/types/survey-publish";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { writeCategories } from "./writeCategories";

const category = (id: string, weight = 1): ApiCategoryRequest => ({
  id,
  name: { pl: `Kategoria ${id}` },
  weight,
  isHidden: false,
});

const setup = () => {
  const requests: { route: string; body: unknown }[] = [];
  const http = createAccountHttp(async (config) => {
    requests.push({
      route: `${config.method?.toUpperCase()} ${config.url}`,
      body: config.data ? JSON.parse(config.data as string) : undefined,
    });

    return createApiReply(200, {})(config);
  });
  let counter = 0;
  const createId = () => `new-${(counter += 1)}`;

  return { http, requests, createId };
};

describe("writeCategories()", () => {
  describe("given categories that did not change", () => {
    it("writes nothing and keeps the ids", async () => {
      const { http, requests, createId } = setup();

      const ids = await writeCategories(http, {
        surveyId: "s1",
        sent: [category("c1")],
        next: [category("c1")],
        ids: { c1: "api-c1" },
        createId,
      });

      expect(requests).toEqual([]);
      expect(ids).toEqual({ c1: "api-c1" });
    });
  });

  describe("given a changed and a new category", () => {
    it("changes the first in place and adds the second with an id of its own", async () => {
      const { http, requests, createId } = setup();

      const ids = await writeCategories(http, {
        surveyId: "s1",
        sent: [category("c1")],
        next: [category("c1", 3), category("c2")],
        ids: { c1: "api-c1" },
        createId,
      });

      expect(requests).toEqual([
        {
          route: "PUT /v1/survey/s1/categories/api-c1",
          body: { name: { pl: "Kategoria c1" }, weight: 3, isHidden: false },
        },
        {
          route: "POST /v1/survey/s1/categories",
          body: {
            id: "new-1",
            name: { pl: "Kategoria c2" },
            weight: 1,
            isHidden: false,
          },
        },
      ]);
      expect(ids).toEqual({ c1: "api-c1", c2: "new-1" });
    });
  });

  describe("given a category the draft no longer has", () => {
    it("leaves it for later", async () => {
      const { http, requests, createId } = setup();

      const ids = await writeCategories(http, {
        surveyId: "s1",
        sent: [category("c1")],
        next: [],
        ids: { c1: "api-c1" },
        createId,
      });

      expect(requests).toEqual([]);
      expect(ids).toEqual({ c1: "api-c1" });
    });
  });

  describe("given a sent category the copy has no id for", () => {
    it("adds it", async () => {
      const { http, requests, createId } = setup();

      const ids = await writeCategories(http, {
        surveyId: "s1",
        sent: [category("c1")],
        next: [category("c1")],
        ids: {},
        createId,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        "POST /v1/survey/s1/categories",
      ]);
      expect(ids).toEqual({ c1: "new-1" });
    });
  });
});
