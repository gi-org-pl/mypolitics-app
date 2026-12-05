import { describe, expect, it } from "vitest";

import { mixColors } from "./mixColors";

describe("mixColors()", () => {
  describe("given two colours and a share of the second", () => {
    it("mixes each channel by the share, in lower-case hex", () => {
      expect(mixColors("#000000", "#FFFFFF", 0.5)).toBe("#808080");
      expect(mixColors("#3f7fbf", "#0B1A22", 0.62)).toBe("#1f405e");
    });
  });

  describe("given a share of 0 or 1", () => {
    it("gives the first or the second colour", () => {
      expect(mixColors("#2A9D8F", "#FFFFFF", 0)).toBe("#2a9d8f");
      expect(mixColors("#2A9D8F", "#FFFFFF", 1)).toBe("#ffffff");
    });
  });
});
