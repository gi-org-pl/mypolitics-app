import { describe, expect, it } from "vitest";

import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";

import { drawAvatarSymbol } from "./drawAvatarSymbol";

describe("drawAvatarSymbol()", () => {
  describe("given an icon of the set", () => {
    it("centres its own shape on the point, its longer side as long as asked, white on a dark colour", () => {
      // The dove's shape is 512 x 510 from 0,2 (`ORIENTATION_ICON_BOXES`).
      expect(drawAvatarSymbol("fa-dove", 16, 16, "#4c75b2")).toBe(
        `<g transform="translate(16 16) scale(0.03125) translate(-256 -257)" color="#fff" fill="currentColor">${ORIENTATION_ICONS["fa-dove"].body}</g>`,
      );
    });

    it("is black on a light colour", () => {
      expect(drawAvatarSymbol("fa-dove", 16, 16, "#fff176")).toContain(
        'color="#000"',
      );
    });
  });

  describe("given a symbol of the old avatar system", () => {
    it("draws the icon that stands in for it", () => {
      expect(drawAvatarSymbol("dove", 16, 16, "#4c75b2")).toBe(
        drawAvatarSymbol("fa-dove", 16, 16, "#4c75b2"),
      );
    });
  });

  describe("given an unknown symbol", () => {
    it.each(["logo", "constructor"])("draws the star for %s", (symbol) => {
      expect(drawAvatarSymbol(symbol, 22.15, 8, "#4c75b2")).toBe(
        drawAvatarSymbol("fa-star", 22.15, 8, "#4c75b2"),
      );
    });
  });
});
