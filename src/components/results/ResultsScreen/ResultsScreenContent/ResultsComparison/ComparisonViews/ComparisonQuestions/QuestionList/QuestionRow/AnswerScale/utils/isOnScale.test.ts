import { describe, expect, it } from "vitest";

import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { isOnScale } from "./isOnScale";

const question = createSurveyQuestion("q1", [
  "Zdecydowanie za",
  "Częściowo za",
  "Częściowo przeciw",
  "Zdecydowanie przeciw",
  "To zależy od okoliczności",
]);
const [stronglyAgree, agree, , , ownWording] = question.possibleAnswers;

describe("isOnScale()", () => {
  describe("given answers that are all stops of the scale", () => {
    it("is true", () => {
      expect(isOnScale(question, [[stronglyAgree], [agree], []])).toBe(true);
    });
  });

  describe("given an answer of its own wording", () => {
    it("is false, so the question is drawn as chips", () => {
      expect(isOnScale(question, [[stronglyAgree], [ownWording]])).toBe(false);
    });
  });

  describe("given a question that does not agree or disagree", () => {
    it("is false", () => {
      expect(
        isOnScale({ ...question, answerType: "one-of-many" }, [[agree]]),
      ).toBe(false);
    });
  });
});
