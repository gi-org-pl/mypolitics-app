import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getComparisonShare } from "./getComparisonShare";

const createFriend = (value?: number, endValue?: number) => ({
  orientation: createOrientation("friend", "Znajomy"),
  value,
  endValue,
});

describe("getComparisonShare()", () => {
  describe("given a proportional bar with two sides", () => {
    it("places them by the proportion of their two sides", () => {
      expect(getComparisonShare(createFriend(30, 10), true)).toEqual({
        value: 75,
        displayValue: 75,
      });
    });

    it("gives no place without points or without the percent of a side", () => {
      expect(getComparisonShare(createFriend(0, 0), true)).toBeNull();
      expect(getComparisonShare(createFriend(30), true)).toBeNull();
      expect(getComparisonShare(createFriend(undefined, 10), true)).toBeNull();
    });
  });

  describe("given a separate bar, or one with one side", () => {
    it("places them by their own percent", () => {
      const own = { value: 30.6, displayValue: 31 };

      expect(
        getComparisonShare(createFriend(30.6, 10), true, "separate"),
      ).toEqual(own);
      expect(getComparisonShare(createFriend(30.6), false)).toEqual(own);
    });

    it("keeps the percent on the bar", () => {
      expect(getComparisonShare(createFriend(140), false)?.value).toBe(100);
    });

    it("gives no place without a percent", () => {
      expect(getComparisonShare(createFriend(), false)).toBeNull();
    });
  });
});
