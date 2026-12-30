import { describe, expect, it } from "vitest";

import { NO_RESEARCH_PROBE_TAG } from "@/constants/research-probe";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { canCarryProbe } from "./canCarryProbe";

describe("canCarryProbe()", () => {
  describe("given a quiz", () => {
    it("can carry one, with other tags and with none", () => {
      expect(canCarryProbe(createSurvey())).toBe(true);
      expect(canCarryProbe(createSurvey({ tags: ["elections"] }))).toBe(true);
    });
  });

  describe("given the survey of a study itself", () => {
    it("cannot", () => {
      expect(canCarryProbe(createProbeSurvey())).toBe(false);
    });
  });

  describe("given a quiz tagged to go without one", () => {
    it("cannot", () => {
      expect(
        canCarryProbe(
          createSurvey({ tags: ["elections", NO_RESEARCH_PROBE_TAG] }),
        ),
      ).toBe(false);
    });
  });
});
