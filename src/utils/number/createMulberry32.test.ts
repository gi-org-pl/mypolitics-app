import { describe, expect, it } from "vitest";

import { createMulberry32 } from "./createMulberry32";

const take = (next: () => number, count: number): number[] =>
  Array.from({ length: count }, () => next());

describe("createMulberry32()", () => {
  describe("given a seed", () => {
    it("gives the reference sequence of mulberry32", () => {
      expect(take(createMulberry32(1), 3)).toEqual([
        0.627_073_940_588_161_3, 0.002_735_721_180_215_478,
        0.527_447_039_959_952_2,
      ]);
    });

    it("gives the same numbers for the same seed and others for another", () => {
      expect(take(createMulberry32(42), 20)).toEqual(
        take(createMulberry32(42), 20),
      );
      expect(take(createMulberry32(43), 20)).not.toEqual(
        take(createMulberry32(42), 20),
      );
    });

    it("treats an unsigned seed past 2^31 like its signed 32-bit form", () => {
      expect(take(createMulberry32(0xff_ff_ff_ff), 5)).toEqual(
        take(createMulberry32(-1), 5),
      );
    });
  });

  describe("when many numbers are drawn", () => {
    it("keeps every number in [0, 1)", () => {
      const numbers = take(createMulberry32(7), 5000);

      expect(numbers.every((value) => value >= 0 && value < 1)).toBe(true);
    });
  });
});
