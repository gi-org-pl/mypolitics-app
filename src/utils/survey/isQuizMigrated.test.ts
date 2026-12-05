import { describe, expect, it } from "vitest";

import { SurveyLoadStatus } from "@/types/survey";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { isQuizMigrated } from "./isQuizMigrated";

describe("isQuizMigrated()", () => {
  describe("given a quiz that was read and has result modules", () => {
    it("returns true", () => {
      const survey = createSurvey({
        resultModules: [createResultModule("header", "header")],
      });

      expect(isQuizMigrated({ status: SurveyLoadStatus.Ready, survey })).toBe(
        true,
      );
    });
  });

  describe("given a quiz that was read but has no result modules", () => {
    it("returns false", () => {
      const survey = createSurvey({ resultModules: [] });

      expect(isQuizMigrated({ status: SurveyLoadStatus.Ready, survey })).toBe(
        false,
      );
    });
  });

  describe("given a quiz that was not read", () => {
    it.each([
      SurveyLoadStatus.Loading,
      SurveyLoadStatus.NotFound,
      SurveyLoadStatus.Failed,
    ] as const)("returns false while its load is %s", (status) => {
      expect(isQuizMigrated({ status })).toBe(false);
    });
  });
});
