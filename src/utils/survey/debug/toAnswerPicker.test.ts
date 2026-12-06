import { describe, expect, it } from "vitest";

import { RANDOM_FILL_SOURCE } from "@/constants/debug";

import { debugSurvey } from "./debugSurvey.fixtures";
import { toAnswerPicker } from "./toAnswerPicker";

const [question] = debugSurvey.questions;

describe("toAnswerPicker()", () => {
  describe("given an orientation", () => {
    it("picks the orientation's answer", () => {
      expect(toAnswerPicker("right")(question)).toBe("q1-a4");
    });
  });

  describe("given the random source", () => {
    it("picks one of the question's answers", () => {
      const ids = question.possibleAnswers.map(({ id }) => id);

      expect(ids).toContain(toAnswerPicker(RANDOM_FILL_SOURCE)(question));
    });
  });
});
