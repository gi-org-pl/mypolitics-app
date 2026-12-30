import { describe, expect, it } from "vitest";

import { isNamedMatch } from "./isNamedMatch";

describe("isNamedMatch()", () => {
  describe("given a module without the setting", () => {
    it.each([
      [0, false],
      [25, false],
      [25.4, false], // shown as 25%
      [25.5, true], // shown as 26%
      [26, true],
      [49, true],
      [90, true],
    ])("names a match above 25%% as it is shown: %s", (value, isNamed) => {
      expect(isNamedMatch(value)).toBe(isNamed);
      expect(isNamedMatch(value, "closest")).toBe(isNamed);
    });
  });

  describe("given a module that says nothing matches", () => {
    it("names a partial match at the least", () => {
      expect(isNamedMatch(49.4, "no_match")).toBe(false);
      expect(isNamedMatch(50, "no_match")).toBe(true);
    });
  });

  describe("given a module that names its leader all the same", () => {
    it("names any match", () => {
      expect(isNamedMatch(0, "named")).toBe(true);
      expect(isNamedMatch(20, "named")).toBe(true);
    });
  });
});
