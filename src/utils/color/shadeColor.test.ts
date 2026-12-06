import { describe, expect, it } from "vitest";

import { shadeColor } from "./shadeColor";

describe("shadeColor()", () => {
  describe("given a factor below 1", () => {
    it("darkens each channel, in lower-case hex", () => {
      expect(shadeColor("#DCC69A", 0.82)).toBe("#b4a27e");
    });
  });

  describe("given a factor above 1", () => {
    it("lightens each channel, never past full", () => {
      expect(shadeColor("#3A4452", 1.6)).toBe("#5d6d83");
      expect(shadeColor("#C0FFEE", 1.6)).toBe("#ffffff");
    });
  });
});
