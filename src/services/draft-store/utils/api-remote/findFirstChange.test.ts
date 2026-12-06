import { describe, expect, it } from "vitest";

import { findFirstChange } from "./findFirstChange";

describe("findFirstChange()", () => {
  describe("given two equal lists", () => {
    it("returns the length of the new list", () => {
      expect(findFirstChange([{ a: 1 }, { a: 2 }], [{ a: 1 }, { a: 2 }])).toBe(
        2,
      );
    });
  });

  describe("given a new list cut short", () => {
    it("returns its length, where the old one goes on", () => {
      expect(findFirstChange([1, 2, 3], [1, 2])).toBe(2);
    });
  });

  describe("given an item that changed", () => {
    it("returns its index", () => {
      expect(findFirstChange([1, 2, 3], [1, 9, 3])).toBe(1);
    });
  });

  describe("given items that moved", () => {
    it("returns the first place that differs", () => {
      expect(findFirstChange([1, 2, 3], [2, 1, 3])).toBe(0);
    });
  });

  describe("given items added at the end", () => {
    it("returns the index of the first added", () => {
      expect(findFirstChange([1], [1, 2])).toBe(1);
    });
  });

  describe("given an empty old list", () => {
    it("returns 0 for a new list with items and 0 for an empty one", () => {
      expect(findFirstChange([], [1])).toBe(0);
      expect(findFirstChange([], [])).toBe(0);
    });
  });
});
