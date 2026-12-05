import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { groupByOrientationType } from "./groupByOrientationType";

const item = (id: string, type: "ideology" | "party" | "identity") => ({
  orientation: createOrientation(id, id, { type }),
});

describe("groupByOrientationType()", () => {
  describe("given orientations of several types", () => {
    it("groups them in the order each type first comes, keeping the order inside", () => {
      const items = [
        item("a", "party"),
        item("b", "ideology"),
        item("c", "party"),
        item("d", "identity"),
      ];

      expect(
        groupByOrientationType(items).map(({ type, items: grouped }) => [
          type,
          grouped.map(({ orientation }) => orientation.id),
        ]),
      ).toEqual([
        ["party", ["a", "c"]],
        ["ideology", ["b"]],
        ["identity", ["d"]],
      ]);
    });
  });

  describe("given one type", () => {
    it("makes one group", () => {
      expect(groupByOrientationType([item("a", "ideology")])).toHaveLength(1);
    });
  });

  describe("given nothing", () => {
    it("makes no group", () => {
      expect(groupByOrientationType([])).toEqual([]);
    });
  });
});
