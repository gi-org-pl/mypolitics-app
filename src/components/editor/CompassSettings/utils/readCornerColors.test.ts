import { describe, expect, it } from "vitest";

import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";

import { readCornerColors } from "./readCornerColors";

describe("readCornerColors", () => {
  describe("given a module that sets no colours", () => {
    it("gives the default colour of each corner", () => {
      expect(readCornerColors({ values: [] })).toEqual({
        topLeft: DEFAULT_COMPASS_QUADRANTS.topLeft.color,
        topRight: DEFAULT_COMPASS_QUADRANTS.topRight.color,
        bottomLeft: DEFAULT_COMPASS_QUADRANTS.bottomLeft.color,
        bottomRight: DEFAULT_COMPASS_QUADRANTS.bottomRight.color,
      });
    });
  });

  describe("given a module that sets a safe colour", () => {
    it("gives it for its corner only", () => {
      const colors = readCornerColors({
        values: [{ key: "color.topRight", value: " #112233 " }],
      });

      expect(colors.topRight).toBe("#112233");
      expect(colors.topLeft).toBe(DEFAULT_COMPASS_QUADRANTS.topLeft.color);
    });
  });

  describe("given a colour that is unsafe or not a text", () => {
    it("falls back to the default", () => {
      const colors = readCornerColors({
        values: [
          { key: "color.topLeft", value: "url(x)" },
          { key: "color.bottomLeft", value: { pl: "#112233" } },
        ],
      });

      expect(colors.topLeft).toBe(DEFAULT_COMPASS_QUADRANTS.topLeft.color);
      expect(colors.bottomLeft).toBe(
        DEFAULT_COMPASS_QUADRANTS.bottomLeft.color,
      );
    });
  });
});
