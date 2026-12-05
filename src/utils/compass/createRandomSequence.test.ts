import { describe, expect, it } from "vitest";

import { createRandomSequence } from "./createRandomSequence";

const take = (next: () => number, count: number): number[] =>
  Array.from({ length: count }, () => next());

describe("createRandomSequence()", () => {
  describe("given the same seed and purpose twice", () => {
    it("gives the same numbers in the same order", () => {
      expect(take(createRandomSequence("result-1", "region"), 50)).toEqual(
        take(createRandomSequence("result-1", "region"), 50),
      );
    });
  });

  describe("given another seed or another purpose", () => {
    it("gives other numbers", () => {
      const first = take(createRandomSequence("result-1", "region"), 10);

      expect(take(createRandomSequence("result-2", "region"), 10)).not.toEqual(
        first,
      );
      expect(take(createRandomSequence("result-1", "other"), 10)).not.toEqual(
        first,
      );
    });
  });

  describe("when many numbers are drawn", () => {
    const numbers = take(createRandomSequence("result-1", "region"), 10_000);

    it("keeps every number in [0, 1)", () => {
      expect(numbers.every((value) => value >= 0 && value < 1)).toBe(true);
    });

    it("spreads them evenly enough over the range", () => {
      const mean = numbers.reduce((sum, value) => sum + value, 0) / 10_000;
      const lowShare = numbers.filter((value) => value < 0.1).length / 10_000;

      expect(mean).toBeGreaterThan(0.48);
      expect(mean).toBeLessThan(0.52);
      expect(lowShare).toBeGreaterThan(0.08);
      expect(lowShare).toBeLessThan(0.12);
    });
  });
});
