import { describe, expect, it } from "vitest";

import { isNamedMatch } from "./isNamedMatch";

describe("isNamedMatch()", () => {
  describe("given a partial match or more", () => {
    it("names it, whatever the header says of a low match", () => {
      expect(isNamedMatch(60)).toBe(true);
      expect(isNamedMatch(90, "no_match")).toBe(true);
    });
  });

  describe("given a value below a partial match", () => {
    it("names it only when the header names a low match all the same", () => {
      expect(isNamedMatch(20)).toBe(false);
      expect(isNamedMatch(20, "no_match")).toBe(false);
      expect(isNamedMatch(20, "named")).toBe(true);
    });
  });
});
