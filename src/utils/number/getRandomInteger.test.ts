import { describe, expect, it } from "vitest";

import { getRandomInteger } from "./getRandomInteger";

describe("getRandomInteger()", () => {
  describe("given a random number at either end of its range", () => {
    it("returns the bounds themselves", () => {
      expect(getRandomInteger(62, 96, () => 0)).toBe(62);
      expect(getRandomInteger(62, 96, () => 0.9999)).toBe(96);
    });
  });

  describe("given Math.random", () => {
    it("returns whole numbers within the bounds", () => {
      for (let draw = 0; draw < 200; draw += 1) {
        const value = getRandomInteger(62, 96);

        expect(Number.isInteger(value)).toBe(true);
        expect(value).toBeGreaterThanOrEqual(62);
        expect(value).toBeLessThanOrEqual(96);
      }
    });
  });

  describe("given equal bounds", () => {
    it("returns that number", () => {
      expect(getRandomInteger(5, 5, () => 0.7)).toBe(5);
    });
  });
});
