import { describe, expect, it } from "vitest";

import { hasDuplicates } from "./hasDuplicates";

describe("hasDuplicates()", () => {
  describe("given distinct values", () => {
    it("returns false", () => {
      expect(hasDuplicates(["a", "b", "c"])).toBe(false);
      expect(hasDuplicates([])).toBe(false);
    });
  });

  describe("given a value twice", () => {
    it("returns true", () => {
      expect(hasDuplicates(["a", "b", "a"])).toBe(true);
    });
  });
});
