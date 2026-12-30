import { describe, expect, it } from "vitest";

import { getAxisShares } from "./getAxisShares";

const getShown = (start?: number, end?: number) => {
  const shares = getAxisShares(start, end);

  return shares && [shares.start.displayValue, shares.end.displayValue];
};

describe("getAxisShares()", () => {
  describe("given the percents of both sides", () => {
    it.each([
      { start: 30, end: 10, shown: [75, 25] },
      { start: 80, end: 60, shown: [57, 43] },
      { start: 90, end: 90, shown: [50, 50] },
      { start: 69, end: 31, shown: [69, 31] },
      { start: 33, end: 1, shown: [97, 3] },
      { start: 140, end: 50, shown: [67, 33] },
    ])("shows $start and $end in proportion", ({ start, end, shown }) => {
      expect(getShown(start, end)).toEqual(shown);
    });

    it("keeps the exact proportion beside the shown number", () => {
      const shares = getAxisShares(10, 20);

      expect(shares?.start.value).toBeCloseTo(33.333, 2);
      expect(shares?.end.value).toBeCloseTo(66.667, 2);
    });

    it("always adds up to 100, the same way round when the sides swap", () => {
      for (let start = 0; start <= 100; start += 1) {
        for (let end = 1; end <= 100; end += 1) {
          const [shownStart, shownEnd] = getShown(start, end) ?? [];

          expect(shownStart + shownEnd).toBe(100);
          expect(getShown(end, start)).toEqual([shownEnd, shownStart]);
        }
      }
    });

    it("rounds two halves apart, not both up", () => {
      expect(getShown(1, 7)).toEqual([12, 88]);
      expect(getShown(7, 1)).toEqual([88, 12]);
    });
  });

  describe("given points on one side only", () => {
    it("gives that side the whole bar", () => {
      expect(getShown(0, 40)).toEqual([0, 100]);
      expect(getShown(40, 0)).toEqual([100, 0]);
    });
  });

  describe("given no proportion to show", () => {
    it("returns nothing with no points on either side", () => {
      expect(getAxisShares(0, 0)).toBeNull();
    });

    it("returns nothing without the percent of a side", () => {
      expect(getAxisShares(undefined, 40)).toBeNull();
      expect(getAxisShares(40, undefined)).toBeNull();
      expect(getAxisShares(Number.NaN, 40)).toBeNull();
    });

    it("returns nothing on a separate scale", () => {
      expect(getAxisShares(30, 10, "separate")).toBeNull();
    });
  });
});
