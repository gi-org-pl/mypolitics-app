import { describe, expect, it } from "vitest";

import {
  comparisonQuiz,
  friendAnswers,
  takerAnswers,
} from "@/utils/comparison/comparison.fixtures";

import { getPairAgreements } from "./getPairAgreements";

describe("getPairAgreements()", () => {
  describe("given three people", () => {
    it("returns each pair once, the first person with the others first", () => {
      expect(
        getPairAgreements(comparisonQuiz, [
          takerAnswers,
          friendAnswers,
          takerAnswers,
        ]),
      ).toEqual([
        { first: 0, second: 1, score: 33 },
        { first: 0, second: 2, score: 100 },
        { first: 1, second: 2, score: 33 },
      ]);
    });
  });

  describe("given six people", () => {
    it("returns fifteen pairs", () => {
      expect(
        getPairAgreements(comparisonQuiz, Array(6).fill(takerAnswers)),
      ).toHaveLength(15);
    });
  });

  describe("given a person with no answer", () => {
    it("keeps their pairs, with no score", () => {
      expect(getPairAgreements(comparisonQuiz, [takerAnswers, []])).toEqual([
        { first: 0, second: 1, score: undefined },
      ]);
    });
  });

  describe("given fewer than two people", () => {
    it("returns no pair", () => {
      expect(getPairAgreements(comparisonQuiz, [takerAnswers])).toEqual([]);
      expect(getPairAgreements(comparisonQuiz, [])).toEqual([]);
    });
  });
});
