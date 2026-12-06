import { describe, expect, it } from "vitest";

import { createScoredQuestion } from "@/utils/vitest/survey/createScoredQuestion";

import { debugSurvey } from "./debugSurvey.fixtures";
import { pickOrientationAnswer } from "./pickOrientationAnswer";

const [scale, , oneOfMany] = debugSurvey.questions;

describe("pickOrientationAnswer()", () => {
  describe("given a question that feeds the orientation", () => {
    it("picks the answer that gives it the most points", () => {
      expect(pickOrientationAnswer(scale, "left")).toBe("q1-a1");
      expect(pickOrientationAnswer(scale, "right")).toBe("q1-a4");
      expect(pickOrientationAnswer(oneOfMany, "centre")).toBe("q3-a2");
    });

    it("of answers that give it as much, picks the one that gives the others the least", () => {
      const question = createScoredQuestion("q", [
        [2, ["left", "right"]],
        [2, ["left"]],
      ]);

      expect(pickOrientationAnswer(question, "left")).toBe("q-a2");
    });
  });

  describe("given a question that does not feed it", () => {
    it("picks the answer that gives the other orientations the least, the first of equals", () => {
      expect(pickOrientationAnswer(scale, "centre")).toBe("q1-a2");
    });
  });

  describe("given an answer with a weight that does not count", () => {
    it("counts it as no points", () => {
      const question = createScoredQuestion("q", [
        [-3, ["left"]],
        [1, ["left"]],
      ]);

      expect(pickOrientationAnswer(question, "left")).toBe("q-a2");
    });
  });

  describe("given a question with no answers", () => {
    it("picks nothing", () => {
      expect(
        pickOrientationAnswer({ possibleAnswers: [] }, "left"),
      ).toBeUndefined();
    });
  });
});
