import { describe, expect, it } from "vitest";

import { getOrientationWindow } from "./getOrientationWindow";

describe("getOrientationWindow()", () => {
  describe("given fewer items than the window", () => {
    it("repeats them in order from the offset", () => {
      expect(
        getOrientationWindow(["a", "b", "c"], 1, 5).map(({ item }) => item),
      ).toEqual(["b", "c", "a", "b", "c"]);
    });
  });

  describe("when the window moves on by one", () => {
    it("keeps the keys of the items that stay", () => {
      const before = getOrientationWindow(["a", "b", "c"], 0, 3);
      const after = getOrientationWindow(["a", "b", "c"], 1, 3);

      expect(before.map(({ key }) => key)).toEqual([0, 1, 2]);
      expect(after.map(({ key }) => key)).toEqual([1, 2, 3]);
    });
  });

  describe("given an offset below zero", () => {
    it("counts back from the end of the list", () => {
      expect(
        getOrientationWindow(["a", "b", "c"], -2, 4).map(({ item }) => item),
      ).toEqual(["b", "c", "a", "b"]);
    });
  });

  describe("given no items", () => {
    it("is empty", () => {
      expect(getOrientationWindow([], 0, 5)).toEqual([]);
    });
  });
});
