import { describe, expect, it } from "vitest";

import { addAnswers } from "./addAnswers";

describe("addAnswers", () => {
  describe("given no sample answer", () => {
    it("is the person's own percent", () => {
      expect(addAnswers(69, [])).toBe(69);
    });

    it("is not rounded up to a threshold it is under", () => {
      expect(addAnswers(49.505, [])).toBe(49.505);
    });
  });

  describe("given answers that gave all, a part and none of the points", () => {
    it.each([
      [[1], 67],
      [[0.5], 50],
      [[0], 33],
      [[1, 1], 75],
    ])("is the points out of the most possible: %j", (shares, percent) => {
      expect(addAnswers(50, shares)).toBe(percent);
    });
  });

  describe("given an end of the scale", () => {
    it("never leaves it", () => {
      expect(addAnswers(100, [1, 1, 1])).toBe(100);
      expect(addAnswers(0, [0, 0])).toBe(0);
    });
  });
});
