import { describe, expect, it } from "vitest";

import type { SurveyPayload } from "@/types/survey-publish";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { updateSections } from "./updateSections";

type Section = SurveyPayload["sections"][number];

const section = (
  moduleId: string,
  position: number,
  axisIds: string[] = [],
): Section => ({
  moduleId,
  request: { type: "header", position, axisIds },
});

const setup = (createdId: unknown = "api-new") => {
  const requests: { route: string; body: unknown }[] = [];
  const http = createAccountHttp(async (config) => {
    requests.push({
      route: `${config.method?.toUpperCase()} ${config.url}`,
      body: config.data ? JSON.parse(config.data as string) : undefined,
    });

    return createApiReply(200, { id: createdId })(config);
  });

  return { http, requests };
};

const BASE = "/v1/survey/s1/result-sections";

describe("updateSections()", () => {
  describe("given sections that did not change", () => {
    it("writes nothing", async () => {
      const { http, requests } = setup();
      const sent = [section("m1", 0)];

      const ids = await updateSections(http, {
        surveyId: "s1",
        sent,
        next: sent,
        sectionIds: { m1: "api-m1" },
        ids: {},
        isEverySectionStale: false,
      });

      expect(requests).toEqual([]);
      expect(ids).toEqual({ m1: "api-m1" });
    });
  });

  describe("given a removed, a changed and a new section", () => {
    it("deletes, writes over and adds", async () => {
      const { http, requests } = setup();

      const ids = await updateSections(http, {
        surveyId: "s1",
        sent: [section("m1", 0), section("m2", 1), section("m3", 2)],
        next: [section("m1", 0), section("m2", 5), section("m4", 3)],
        sectionIds: { m1: "api-m1", m2: "api-m2", m3: "api-m3" },
        ids: {},
        isEverySectionStale: false,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        `DELETE ${BASE}/api-m3`,
        `PUT ${BASE}/api-m2`,
        `POST ${BASE}`,
      ]);
      expect(ids).toEqual({ m1: "api-m1", m2: "api-m2", m4: "api-new" });
    });
  });

  describe("given axes that were written again", () => {
    it("writes every section over, with the new axis ids", async () => {
      const { http, requests } = setup();
      const sent = [section("m1", 0, ["a1"])];

      await updateSections(http, {
        surveyId: "s1",
        sent,
        next: sent,
        sectionIds: { m1: "api-m1" },
        ids: { a1: "api-a1" },
        isEverySectionStale: true,
      });

      expect(requests).toEqual([
        {
          route: `PUT ${BASE}/api-m1`,
          body: { type: "header", position: 0, axisIds: ["api-a1"] },
        },
      ]);
    });
  });

  describe("given a removed section the copy has no id for", () => {
    it("does not delete it", async () => {
      const { http, requests } = setup();

      await updateSections(http, {
        surveyId: "s1",
        sent: [section("m1", 0)],
        next: [],
        sectionIds: {},
        ids: {},
        isEverySectionStale: false,
      });

      expect(requests).toEqual([]);
    });
  });

  describe("given an answer to a new section that has no id", () => {
    it("rejects", async () => {
      const { http } = setup(null);

      await expect(
        updateSections(http, {
          surveyId: "s1",
          sent: [],
          next: [section("m1", 0)],
          sectionIds: {},
          ids: {},
          isEverySectionStale: false,
        }),
      ).rejects.toThrow();
    });
  });
});
