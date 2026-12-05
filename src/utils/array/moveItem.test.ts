import { describe, expect, it } from "vitest";

import { moveItem } from "./moveItem";

describe("moveItem()", () => {
  describe("given a move inside the list", () => {
    it("moves the id by that many places", () => {
      expect(moveItem(["a", "b", "c"], "a", 1)).toEqual(["b", "a", "c"]);
      expect(moveItem(["a", "b", "c"], "c", -2)).toEqual(["c", "a", "b"]);
    });
  });

  describe("given a move past an end, or an id not in the list", () => {
    it("keeps the order, never leaving the list", () => {
      expect(moveItem(["a", "b"], "a", -1)).toEqual(["a", "b"]);
      expect(moveItem(["a", "b"], "a", 5)).toEqual(["b", "a"]);
      expect(moveItem(["a", "b"], "x", 1)).toEqual(["a", "b"]);
    });
  });
});
