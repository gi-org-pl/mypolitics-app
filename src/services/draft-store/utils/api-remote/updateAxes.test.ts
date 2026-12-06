import { describe, expect, it } from "vitest";

import type { ApiAxisRequest } from "@/types/survey-publish";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { updateAxes } from "./updateAxes";

const axis = (id: string, positive: string[] = []): ApiAxisRequest => ({
  id,
  name: id,
  description: "",
  type: "axis",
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
    it("removes from the first change on and writes again with new ids", async () => {
      const { http, requests, createId } = setup();

      const result = await updateAxes(http, {
        surveyId: "s1",
        sent: [axis("a1"), axis("a2")],
        next: [axis("a1"), axis("a2", ["o1"]), axis("a3")],
        ids: { a1: "api-a1", a2: "api-a2", o1: "api-o1" },
        createId,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        "DELETE /v1/survey/s1/axis/api-a2",
        "POST /v1/survey/s1/axis",
        "POST /v1/survey/s1/axis",
      ]);
      expect(requests[1].body).toMatchObject({
        id: "new-1",
        positiveOrientations: ["api-o1"],
      });
      expect(requests[2].body).toMatchObject({ id: "new-2" });
      expect(result).toEqual({
        ids: { a1: "api-a1", o1: "api-o1", a2: "new-1", a3: "new-2" },
        isChanged: true,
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

      await updateAxes(http, {
        surveyId: "s1",
        sent: [axis("a1")],
        next: [],
        ids: {},
        createId,
      });

      expect(requests).toEqual([]);
    });
  });
});
