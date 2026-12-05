import { describe, expect, it } from "vitest";

import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { getOrientationCoverage } from "./getOrientationCoverage";
import { coveredQuiz, orientationQuiz } from "./orientation.fixtures";

describe("getOrientationCoverage()", () => {
  describe("given an orientation with answers to some questions", () => {
    it("counts the questions it has an answer to", () => {
      expect(getOrientationCoverage(orientationQuiz, "left")).toEqual({
        answered: 2,
        total: 3,
        share: 2 / 3,
      });
    });
  });

  describe("given an orientation with answers to every question", () => {
    it("has a share of 1", () => {
      expect(getOrientationCoverage(coveredQuiz, "left").share).toBe(1);
    });
  });

  describe("given an orientation no answer lists", () => {
    it("has a share of 0", () => {
      expect(getOrientationCoverage(orientationQuiz, "centre")).toEqual({
        answered: 0,
        total: 3,
        share: 0,
      });
    });
  });

  describe("given a quiz with no questions", () => {
    it("has a share of 0", () => {
      expect(
        getOrientationCoverage(createSurvey({ questions: [] }), "left"),
      ).toEqual({ answered: 0, total: 0, share: 0 });
    });
  });
});
