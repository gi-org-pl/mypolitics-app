import { describe, expect, it } from "vitest";

import { AgreementLevel } from "@/types/comparison";

import { getPairMatrix } from "./getPairMatrix";

const pairs = [
  { first: 0, second: 1, score: 64 },
  { first: 0, second: 2, score: 51 },
  { first: 0, second: 3, score: 38 },
  { first: 1, second: 2, score: 47 },
  { first: 1, second: 3 },
  { first: 2, second: 3, score: 55 },
];

describe("getPairMatrix()", () => {
  describe("given four people", () => {
    it("returns the lower triangle, a row per person after the first", () => {
      const matrix = getPairMatrix(pairs, 4);

      expect(matrix.map((row) => row.length)).toEqual([1, 2, 3]);
      expect(matrix[0]).toEqual([
        {
          first: 0,
          second: 1,
          score: 64,
          level: AgreementLevel.Agreement,
        },
      ]);
      expect(matrix[2][0]).toEqual({
        first: 0,
        second: 3,
        score: 38,
        level: AgreementLevel.Difference,
      });
    });

    it("gives a pair with no score no level", () => {
      expect(getPairMatrix(pairs, 4)[2][1]).toEqual({ first: 1, second: 3 });
    });
  });

  describe("given a pair that is missing", () => {
    it("draws its cell with no score", () => {
      expect(getPairMatrix([], 2)).toEqual([[{ first: 0, second: 1 }]]);
    });
  });

  describe("given fewer than two people", () => {
    it("returns no row", () => {
      expect(getPairMatrix(pairs, 1)).toEqual([]);
      expect(getPairMatrix(pairs, 0)).toEqual([]);
    });
  });
});
