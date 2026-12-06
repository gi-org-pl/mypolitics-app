import { describe, expect, it } from "vitest";

import { findMovedItem } from "./findMovedItem";

describe("findMovedItem()", () => {
  describe("given the same order", () => {
    it("finds nothing moved", () => {
      expect(findMovedItem(["a", "b", "c"], ["a", "b", "c"])).toBeNull();
      expect(findMovedItem([], [])).toBeNull();
    });
  });

  describe("given an item moved down", () => {
    it("names it and the item whose place it took", () => {
      expect(findMovedItem(["a", "b", "c"], ["b", "c", "a"])).toEqual({
        id: "a",
        overId: "c",
      });
    });
  });

  describe("given an item moved up", () => {
    it("names it and the item whose place it took", () => {
      expect(findMovedItem(["a", "b", "c"], ["c", "a", "b"])).toEqual({
        id: "c",
        overId: "a",
      });
    });
  });

  describe("given two neighbours swapped", () => {
    it("names the second as moved up over the first", () => {
      expect(findMovedItem(["a", "b"], ["b", "a"])).toEqual({
        id: "b",
        overId: "a",
      });
    });
  });

  describe("given a move inside the list that leaves its ends", () => {
    it("looks only at the part that changed", () => {
      expect(findMovedItem(["a", "b", "c", "d"], ["a", "c", "b", "d"])).toEqual(
        { id: "c", overId: "b" },
      );
      expect(findMovedItem(["a", "b", "c", "d"], ["a", "d", "b", "c"])).toEqual(
        { id: "d", overId: "b" },
      );
    });
  });
});
