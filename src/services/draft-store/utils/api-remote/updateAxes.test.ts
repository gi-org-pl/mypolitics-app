import { describe, expect, it } from "vitest";

import type { ApiAxisRequest } from "@/types/survey-publish";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { updateAxes } from "./updateAxes";

const axis = (id: string, positive: string[] = []): ApiAxisRequest => ({
  id,
  name: { pl: id },
  description: "",
  type: "axis",
  isMain: false,
  positiveOrientations: positive,
  negativeOrientations: [],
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

const ORDER = "PUT /v1/survey/s1/axis-order";

describe("updateAxes()", () => {
  describe("given axes that did not change", () => {
    it("writes nothing and reports no change", async () => {
      const { http, requests, createId } = setup();

      const result = await updateAxes(http, {
        surveyId: "s1",
        sent: [axis("a1")],
        next: [axis("a1")],
        ids: { a1: "api-a1" },
        createId,
      });

      expect(requests).toEqual([]);
      expect(result).toEqual({ ids: { a1: "api-a1" }, isChanged: false });
    });
  });

  describe("given a changed and an added axis", () => {
    it("writes the changed one again, adds the new one and sets the order", async () => {
      const { http, requests, createId } = setup();

      const result = await updateAxes(http, {
        surveyId: "s1",
        sent: [axis("a1"), axis("a2"), axis("a4")],
        next: [axis("a1"), axis("a2", ["o1"]), axis("a4"), axis("a3")],
        ids: { a1: "api-a1", a2: "api-a2", a4: "api-a4", o1: "api-o1" },
        createId,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        "DELETE /v1/survey/s1/axis/api-a2",
        "POST /v1/survey/s1/axis",
        "POST /v1/survey/s1/axis",
        ORDER,
      ]);
      expect(requests[1].body).toMatchObject({
        id: "new-1",
        positiveOrientations: ["api-o1"],
      });
      expect(requests[2].body).toMatchObject({ id: "new-2" });
      expect(requests[3].body).toEqual({
        axisIds: ["api-a1", "new-1", "api-a4", "new-2"],
      });
      expect(result).toEqual({
        ids: {
          a1: "api-a1",
          a4: "api-a4",
          o1: "api-o1",
          a2: "new-1",
          a3: "new-2",
        },
        isChanged: true,
      });
    });
  });

  describe("given a new axis at the end", () => {
    it("adds it, with no order to set and no section to write again", async () => {
      const { http, requests, createId } = setup();

      const result = await updateAxes(http, {
        surveyId: "s1",
        sent: [axis("a1")],
        next: [axis("a1"), axis("a2")],
        ids: { a1: "api-a1" },
        createId,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        "POST /v1/survey/s1/axis",
      ]);
      expect(result).toEqual({
        ids: { a1: "api-a1", a2: "new-1" },
        isChanged: false,
      });
    });
  });

  describe("given axes that only moved", () => {
    it("sets the draft's order and keeps every id", async () => {
      const { http, requests, createId } = setup();

      const result = await updateAxes(http, {
        surveyId: "s1",
        sent: [axis("a1"), axis("a2")],
        next: [axis("a2"), axis("a1")],
        ids: { a1: "api-a1", a2: "api-a2" },
        createId,
      });

      expect(requests).toEqual([
        { route: ORDER, body: { axisIds: ["api-a2", "api-a1"] } },
      ]);
      expect(result).toEqual({
        ids: { a1: "api-a1", a2: "api-a2" },
        isChanged: false,
      });
    });
  });

  describe("given an axis that was removed", () => {
    it("deletes it and reports a change", async () => {
      const { http, requests, createId } = setup();

      const result = await updateAxes(http, {
        surveyId: "s1",
        sent: [axis("a1")],
        next: [],
        ids: { a1: "api-a1" },
        createId,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        "DELETE /v1/survey/s1/axis/api-a1",
      ]);
      expect(result).toEqual({ ids: {}, isChanged: true });
    });
  });

  describe("given an axis the copy has no id for", () => {
    it("does not delete it", async () => {
      const { http, requests, createId } = setup();

      const result = await updateAxes(http, {
        surveyId: "s1",
        sent: [axis("a1")],
        next: [],
        ids: {},
        createId,
      });

      expect(requests).toEqual([]);
      expect(result).toEqual({ ids: {}, isChanged: false });
    });
  });
});
