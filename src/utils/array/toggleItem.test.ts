import { describe, expect, it } from "vitest";

import { toggleItem } from "./toggleItem";

describe("toggleItem()", () => {
  describe("given an item that is not in the list", () => {
    it("adds it at the end", () => {
      expect(toggleItem(["a"], "b")).toEqual(["a", "b"]);
    });
  });

  describe("given an item that is in the list", () => {
    it("takes it out", () => {
      expect(toggleItem(["a", "b"], "a")).toEqual(["b"]);
    });
  });
});
