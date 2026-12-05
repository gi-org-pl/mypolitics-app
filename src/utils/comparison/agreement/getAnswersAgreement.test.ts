import { describe, expect, it } from "vitest";

import {
  comparisonQuiz,
  friendAnswers,
  friendSide,
  takerAnswers,
} from "@/utils/comparison/comparison.fixtures";

import { getAgreementScore } from "./getAgreementScore";
import { getAnswersAgreement } from "./getAnswersAgreement";

describe("getAnswersAgreement()", () => {
  describe("given the answers of the taker and of a friend", () => {
    it("returns the score the taker gets with that friend today", () => {
      const score = getAnswersAgreement(
        comparisonQuiz,
        takerAnswers,
        friendAnswers,
      );

      expect(score).toBe(
        getAgreementScore(comparisonQuiz, takerAnswers, friendSide),
      );
      expect(score).toBe(33);
    });
  });

  describe("given the same two people in the other order", () => {
    it("returns the same score", () => {
      expect(
        getAnswersAgreement(comparisonQuiz, friendAnswers, takerAnswers),
      ).toBe(33);
    });
  });

  describe("given two people with the same answers", () => {
    it("returns 100", () => {
      expect(
        getAnswersAgreement(comparisonQuiz, takerAnswers, takerAnswers),
      ).toBe(100);
    });
  });

  describe("given no question both answered", () => {
    it("returns no score", () => {
      expect(
        getAnswersAgreement(comparisonQuiz, [], friendAnswers),
      ).toBeUndefined();
    });
  });
});
