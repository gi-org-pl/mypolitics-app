import { describe, expect, it } from "vitest";

import { getShownMatch } from "./getShownMatch";

describe("getShownMatch()", () => {
  describe("given a match", () => {
    it.each([
      [25.49, 25],
      [25.5, 26],
      [100, 100],
    ])("is the whole percent it is shown as: %s", (value, shown) => {
      expect(getShownMatch(value)).toBe(shown);
    });
  });

  describe("given a value outside 0-100", () => {
    it("is the nearer end", () => {
      expect(getShownMatch(-20)).toBe(0);
      expect(getShownMatch(250)).toBe(100);
    });
  });
});
