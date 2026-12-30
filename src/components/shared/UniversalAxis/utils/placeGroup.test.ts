import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { placeGroup } from "./placeGroup";

const friendA = createOrientation("a", "Znajomy A");
const friendB = createOrientation("b", "Znajomy B");
const group = [
  { orientation: friendA, value: 30, endValue: 10 },
  { orientation: friendB, value: 60, endValue: 60 },
];

describe("placeGroup()", () => {
  describe("given a bar with two sides", () => {
    it("places everybody on the scale of the bar", () => {
      expect(placeGroup(group, true)).toEqual([
        { orientation: friendA, value: 75, displayValue: 75 },
        { orientation: friendB, value: 50, displayValue: 50 },
      ]);
      expect(placeGroup(group, true, "separate")).toEqual([
        { orientation: friendA, value: 30, displayValue: 30 },
        { orientation: friendB, value: 60, displayValue: 60 },
      ]);
    });
  });

  describe("given somebody without a place", () => {
    it("leaves them out", () => {
      const placed = placeGroup(
        [{ orientation: friendA, value: 0, endValue: 0 }, group[1]],
        true,
      );

      expect(placed.map(({ orientation }) => orientation)).toEqual([friendB]);
    });
  });
});
