import { describe, expect, it } from "vitest";

import { SurveyLoadStatus } from "@/types/survey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { toPublishedQuizLoad } from "./toPublishedQuizLoad";

const ready = (status?: string) => ({
  status: SurveyLoadStatus.Ready,
  survey: createSurvey({ status }),
});

describe("toPublishedQuizLoad()", () => {
  describe("given a published quiz", () => {
    it("shows it", () => {
      const load = ready("PUBLISHED");

      expect(toPublishedQuizLoad(load)).toBe(load);
    });
  });

  describe("given a reply without a status", () => {
    it("shows the quiz", () => {
      const load = ready();

      expect(toPublishedQuizLoad(load)).toBe(load);
    });
  });

  describe("given a quiz that is not published", () => {
    it.each([
      "DRAFT",
      "READY_FOR_REVIEW",
      "BACK_FOR_FIXES",
      "NEWER_VERSION_PUBLISHED",
      "REJECTED",
      "REMOVED",
    ])("is not found when it is %s", (status) => {
      expect(toPublishedQuizLoad(ready(status))).toEqual({
        status: SurveyLoadStatus.NotFound,
      });
    });
  });

  describe("given a reading that is not done or failed", () => {
    it("leaves it as it is", () => {
      const loading = { status: SurveyLoadStatus.Loading };
      const failed = { status: SurveyLoadStatus.Failed };

      expect(toPublishedQuizLoad(loading)).toBe(loading);
      expect(toPublishedQuizLoad(failed)).toBe(failed);
    });
  });
});
