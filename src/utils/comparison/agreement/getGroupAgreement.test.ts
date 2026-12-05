import { describe, expect, it } from "vitest";

import { getGroupAgreement } from "./getGroupAgreement";

describe("getGroupAgreement()", () => {
  describe("given pairs with scores", () => {
    it("returns their mean, rounded to a whole number", () => {
      expect(
        getGroupAgreement([
          { first: 0, second: 1, score: 33 },
          { first: 0, second: 2, score: 100 },
          { first: 1, second: 2, score: 33 },
        ]),
      ).toBe(55);
      expect(
        getGroupAgreement([
          { first: 0, second: 1, score: 50 },
          { first: 0, second: 2, score: 51 },
        ]),
      ).toBe(51);
    });
  });

  describe("given one pair", () => {
    it("returns its score", () => {
      expect(getGroupAgreement([{ first: 0, second: 1, score: 64 }])).toBe(64);
    });
  });

  describe("given a pair with no score", () => {
    it("does not count it", () => {
      expect(
        getGroupAgreement([
          { first: 0, second: 1, score: 40 },
          { first: 0, second: 2 },
        ]),
      ).toBe(40);
    });
  });

  describe("given no pair with a score", () => {
    it("returns no agreement", () => {
      expect(getGroupAgreement([])).toBeUndefined();
      expect(getGroupAgreement([{ first: 0, second: 1 }])).toBeUndefined();
    });
  });
});
