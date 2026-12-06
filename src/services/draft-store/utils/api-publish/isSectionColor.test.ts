import { describe, expect, it } from "vitest";

import { isSectionColor } from "./isSectionColor";

describe("isSectionColor()", () => {
  describe("given a key of a colour", () => {
    it("says it holds a colour", () => {
      expect(isSectionColor("color.topLeft")).toBe(true);
    });
  });

  describe("given a key of anything else", () => {
    it.each([
      "title",
      "marker",
      "color.unknown",
      "constructor",
    ])("says it does not: %s", (key) => {
      expect(isSectionColor(key)).toBe(false);
    });
  });
});
