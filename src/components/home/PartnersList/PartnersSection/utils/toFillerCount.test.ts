import { describe, expect, it } from "vitest";

import { toFillerCount } from "./toFillerCount";

describe("toFillerCount()", () => {
  describe("given a full last row", () => {
    it("needs no empty cell", () => {
      expect(toFillerCount(12, 6)).toBe(0);
    });
  });

  describe("given a last row with cells missing", () => {
    it("counts the missing cells", () => {
      expect(toFillerCount(9, 6)).toBe(3);
      expect(toFillerCount(7, 3)).toBe(2);
    });
  });

  describe("given no cells", () => {
    it("needs no empty cell", () => {
      expect(toFillerCount(0, 6)).toBe(0);
    });
  });
});
