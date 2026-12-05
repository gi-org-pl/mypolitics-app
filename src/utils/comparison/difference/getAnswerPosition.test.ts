import { describe, expect, it } from "vitest";

import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { getAnswerPosition } from "./getAnswerPosition";

const scale = createSurveyQuestion("q1", [
  "Zdecydowanie za",
  "Częściowo za",
  "Częściowo przeciw",
  "Zdecydowanie przeciw",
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

  describe("given scale answers sent in another order", () => {
    it("places each by its step, not by its place in the list", () => {
      const shuffled = createSurveyQuestion("q3", [
        "Przeciw",
        "Zdecydowanie przeciw",
        "Za",
        "Zdecydowanie za",
      ]);

      expect(getAnswerPosition(shuffled, { id: "q3-a4" })).toBe(0);
      expect(getAnswerPosition(shuffled, { id: "q3-a3" })).toBe(1);
      expect(getAnswerPosition(shuffled, { id: "q3-a1" })).toBe(2);
      expect(getAnswerPosition(shuffled, { id: "q3-a2" })).toBe(3);
    });
  });

  describe("given a scale question with a step missing", () => {
    it("keeps the gap of the missing step", () => {
      const gapped = createSurveyQuestion("q4", [
        "Zdecydowanie za",
        "Zdecydowanie przeciw",
      ]);

      expect(getAnswerPosition(gapped, { id: "q4-a2" })).toBe(3);
    });
  });

  describe("given a custom answer of a scale question", () => {
    it("returns no place", () => {
      const custom = createSurveyQuestion("q5", ["Za", "Nie wiem"]);

      expect(getAnswerPosition(custom, { id: "q5-a2" })).toBeUndefined();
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
