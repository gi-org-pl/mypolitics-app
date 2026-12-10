import { describe, expect, it } from "vitest";

import { SurveyLoadStatus } from "@/types/survey";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { isQuizMigrated } from "./isQuizMigrated";

describe("isQuizMigrated()", () => {
  describe("given a quiz that was read", () => {
    it("is migrated when it has result modules", () => {
      expect(
        isQuizMigrated({
          status: SurveyLoadStatus.Ready,
          survey: createSurvey({
            resultModules: [createResultModule("header", "header")],
          }),
        }),
      ).toBe(true);
    });

    it("is not migrated when it has none", () => {
      expect(
        isQuizMigrated({
          status: SurveyLoadStatus.Ready,
          survey: createSurvey({ resultModules: [] }),
        }),
      ).toBe(false);
    });
  });

  describe("given a quiz that is not found", () => {
    it("is not migrated", () => {
      expect(isQuizMigrated({ status: SurveyLoadStatus.NotFound })).toBe(false);
    });
  });

  describe("given a quiz still loading, or one whose reading failed", () => {
    it.each([[SurveyLoadStatus.Loading], [SurveyLoadStatus.Failed]] as const)(
      "cannot tell yet: %s",
      (status) => {
        expect(isQuizMigrated({ status })).toBeUndefined();
      },
    );
  });
});
