import { describe, expect, it } from "vitest";

import { mixColors } from "./mixColors";

describe("mixColors()", () => {
  describe("given two hex colours", () => {
    it("returns the first at share 0 and the second at share 1", () => {
      expect(mixColors("#003642", "#ffffff", 0)).toBe("#003642");
      expect(mixColors("#003642", "#FFFFFF", 1)).toBe("#ffffff");
    });

    it("mixes channel by channel and rounds", () => {
      expect(mixColors("#000000", "#ffffff", 0.5)).toBe("#808080");
      expect(mixColors("#003642", "#e54c3c", 0.28)).toBe("#403c40");
      expect(mixColors("#3f7fbf", "#0B1A22", 0.62)).toBe("#1f405e");
    });

    it("reads 3-digit colours", () => {
      expect(mixColors("#000", "#fff", 1)).toBe("#ffffff");
    });

    it("keeps the result in range for a share outside 0 to 1", () => {
      expect(mixColors("#808080", "#ffffff", 2)).toBe("#ffffff");
      expect(mixColors("#808080", "#ffffff", -2)).toBe("#000000");
    });
  });

  describe("given a colour that is not hex", () => {
    it("returns undefined", () => {
      expect(mixColors("red", "#ffffff", 0.5)).toBeUndefined();
      expect(mixColors("#ffffff", "rgb(0 0 0)", 0.5)).toBeUndefined();
    });
  });
});
