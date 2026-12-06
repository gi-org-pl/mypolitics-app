import { describe, expect, it } from "vitest";

import { mergeColumnOrder } from "./mergeColumnOrder";

describe("mergeColumnOrder()", () => {
  describe("given a column reordered among the modules of both", () => {
    it("puts its modules in its places, in their new order", () => {
      expect(
        mergeColumnOrder(["h", "a", "x", "b", "y", "c"], ["c", "a", "b"]),
      ).toEqual(["h", "c", "x", "a", "y", "b"]);
    });
  });

  describe("given the same order", () => {
    it("changes nothing", () => {
      expect(mergeColumnOrder(["h", "a", "b"], ["a", "b"])).toEqual([
        "h",
        "a",
        "b",
      ]);
    });
  });
});
