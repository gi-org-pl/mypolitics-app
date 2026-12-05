import { describe, expect, it } from "vitest";

import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { getAnswerPosition } from "./getAnswerPosition";

const scale = createSurveyQuestion("q1", [
  "za",
  "raczej za",
  "raczej przeciw",
  "przeciw",
]);
const choice = createSurveyQuestion("q2", ["a", "b"], {
  answerType: "one-of-many",
});

describe("getAnswerPosition()", () => {
  describe("given an answer of an agree-or-disagree question", () => {
    it("returns its place on the scale", () => {
      expect(getAnswerPosition(scale, { id: "q1-a1" })).toBe(0);
      expect(getAnswerPosition(scale, { id: "q1-a4" })).toBe(3);
    });
  });

  describe("given an answer the question does not have", () => {
    it("returns no place", () => {
      expect(getAnswerPosition(scale, { id: "q1-a9" })).toBeUndefined();
    });
  });

  describe("given a question with no scale", () => {
    it("returns no place", () => {
      expect(getAnswerPosition(choice, { id: "q2-a1" })).toBeUndefined();
    });
  });
});
