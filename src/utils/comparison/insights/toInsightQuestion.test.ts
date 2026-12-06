import { describe, expect, it } from "vitest";

import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { toInsightQuestion } from "./toInsightQuestion";

const question = createSurveyQuestion("q1", [
  "Zdecydowanie za",
  "Częściowo za",
  "Częściowo przeciw",
  "Zdecydowanie przeciw",
]);
const [stronglyAgree, agree, , stronglyDisagree] = question.possibleAnswers;

describe("toInsightQuestion()", () => {
  describe("given two people with different answers", () => {
    it("groups each answer with who chose it, and measures the distance", () => {
      expect(
        toInsightQuestion(question, [[stronglyAgree], [stronglyDisagree]]),
      ).toEqual({
        question,
        answers: [
          { answer: stronglyAgree, people: [0] },
          { answer: stronglyDisagree, people: [1] },
        ],
        spread: 3,
      });
    });
  });

  describe("given two people with the same answer", () => {
    it("draws one answer chosen by both", () => {
      expect(toInsightQuestion(question, [[agree], [agree]])).toEqual({
        question,
        answers: [{ answer: agree, people: [0, 1] }],
        spread: 0,
      });
    });
  });

  describe("given an orientation with several answers", () => {
    it("measures to the nearest one, and shows each of them", () => {
      const insight = toInsightQuestion(question, [
        [agree],
        [stronglyAgree, stronglyDisagree],
      ]);

      expect(insight?.spread).toBe(1);
      expect(insight?.answers).toHaveLength(3);
    });
  });

  describe("given a group", () => {
    it("measures the spread of all of them", () => {
      expect(
        toInsightQuestion(question, [
          [agree],
          [stronglyAgree],
          [stronglyDisagree],
        ])?.spread,
      ).toBe(3);
    });
  });

  describe("given someone with no answer", () => {
    it("leaves the question out", () => {
      expect(toInsightQuestion(question, [[agree], []])).toBeUndefined();
    });
  });
});
