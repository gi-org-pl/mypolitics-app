import { describe, expect, it } from "vitest";

import { getContrastRatio } from "@/utils/color/getContrastRatio";
import { mixColors } from "@/utils/color/mixColors";

import { getShareWithinLimits } from "./getShareWithinLimits";

const BASE = "#003642";

describe("getShareWithinLimits()", () => {
  describe("given a colour and a luminance limit", () => {
    it("returns a share whose mix stays within the limit and just below it", () => {
      const share = getShareWithinLimits({
        base: BASE,
        color: "#ffffff",
        maxRatio: 1.6,
        text: "#ffffff",
        minTextContrast: 4.7,
      });
      const mixed = mixColors(BASE, "#ffffff", share) ?? "";
      const above = mixColors(BASE, "#ffffff", share + 0.01) ?? "";

      expect(share).toBeGreaterThan(0);
      expect(getContrastRatio(mixed, BASE)).toBeLessThanOrEqual(1.6);
      expect(getContrastRatio(mixed, "#ffffff")).toBeGreaterThanOrEqual(4.7);
      expect(
        (getContrastRatio(above, BASE) ?? 0) > 1.6 ||
          (getContrastRatio(above, "#ffffff") ?? 0) < 4.7,
      ).toBe(true);
    });
  });

  describe("given a colour the text would not stay readable on", () => {
    it("lets the text contrast decide the share", () => {
      const share = getShareWithinLimits({
        base: BASE,
        color: "#ffffff",
        maxRatio: 21,
        text: "#ffffff",
        minTextContrast: 4.7,
      });

      expect(
        getContrastRatio(mixColors(BASE, "#ffffff", share), "#ffffff"),
      ).toBeGreaterThanOrEqual(4.7);
      expect(share).toBeLessThan(1);
    });
  });

  describe("given the base itself as the colour", () => {
    it("allows all of it", () => {
      expect(
        getShareWithinLimits({
          base: BASE,
          color: BASE,
          maxRatio: 1.05,
          text: "#ffffff",
          minTextContrast: 4.7,
        }),
      ).toBeCloseTo(1, 4);
    });
  });
});
