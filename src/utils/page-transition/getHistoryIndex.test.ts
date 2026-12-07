import { describe, expect, it } from "vitest";

import { getHistoryIndex } from "./getHistoryIndex";

describe("getHistoryIndex()", () => {
  describe("given the state of an entry the router made", () => {
    it("is its place", () => {
      expect(getHistoryIndex({ usr: null, key: "a1", idx: 3 })).toBe(3);
      expect(getHistoryIndex({ idx: 0 })).toBe(0);
    });
  });

  describe("given a state that does not say", () => {
    it.each([
      ["no state", null],
      ["a state of another kind", "state"],
      ["no place", { key: "a1" }],
      ["an empty place", { idx: null }],
      ["a place that is not a number", { idx: "2" }],
      ["a place that is not finite", { idx: Number.NaN }],
    ])("is nothing for %s", (_, state) => {
      expect(getHistoryIndex(state)).toBeUndefined();
    });
  });
});
