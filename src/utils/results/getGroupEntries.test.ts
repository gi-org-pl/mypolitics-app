import { describe, expect, it } from "vitest";

import type { RankedComparison } from "@/types/results";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { getGroupEntries } from "./getGroupEntries";

const ania = createOrientation("ania", "Ania", { type: "person" });
const bartek = createOrientation("bartek", "Bartek", { type: "person" });
const group: RankedComparison[] = [
  { orientation: ania, values: { a: 40, b: 10 } },
  { orientation: bartek, values: { a: 0 } },
];

describe("getGroupEntries()", () => {
  describe("given a group", () => {
    it("returns everyone with their value for the orientation, in the order of the group", () => {
      expect(getGroupEntries(group, "a")).toEqual([
        { orientation: ania, value: 40 },
        { orientation: bartek, value: 0 },
      ]);
    });

    it("leaves out someone without a value for it", () => {
      expect(getGroupEntries(group, "b")).toEqual([
        { orientation: ania, value: 10 },
      ]);
    });

    it("returns nobody for an orientation no one has a value for", () => {
      expect(getGroupEntries(group, "c")).toEqual([]);
      expect(getGroupEntries(group)).toEqual([]);
    });
  });

  describe("given no group", () => {
    it("returns nothing", () => {
      expect(getGroupEntries(undefined, "a")).toBeUndefined();
    });
  });
});
