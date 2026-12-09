import { describe, expect, it } from "vitest";

import { isReordered } from "./isReordered";

describe("isReordered()", () => {
  describe("given the same items in the same order", () => {
    it("says no", () => {
      expect(isReordered(["a", "b", "c"], ["a", "b", "c"])).toBe(false);
    });
  });

  describe("given two items that swapped places", () => {
    it("says yes", () => {
      expect(isReordered(["a", "b", "c"], ["b", "a", "c"])).toBe(true);
    });
  });

  describe("given an item taken out and one added, the rest in order", () => {
    it("says no", () => {
      expect(isReordered(["a", "b", "c"], ["a", "c", "d"])).toBe(false);
    });
  });

  describe("given an item added and the kept ones in another order", () => {
    it("says yes", () => {
      expect(isReordered(["a", "b"], ["d", "b", "a"])).toBe(true);
    });
  });

  describe("given an empty list", () => {
    it("says no", () => {
      expect(isReordered([], ["a"])).toBe(false);
    });
  });
});
