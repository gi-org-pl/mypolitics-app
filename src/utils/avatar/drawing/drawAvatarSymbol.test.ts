import { describe, expect, it } from "vitest";

import { AVATAR_SYMBOL_DRAWINGS } from "@/constants/avatar/avatarSymbolDrawings";

import { drawAvatarSymbol } from "./drawAvatarSymbol";

describe("drawAvatarSymbol()", () => {
  describe("given a symbol of the library", () => {
    it("places its drawing at the centre, at the scale", () => {
      expect(drawAvatarSymbol("heart", 16, 1.95)).toBe(
        `<g transform="translate(16 16) scale(1.95)">${AVATAR_SYMBOL_DRAWINGS.heart}</g>`,
      );
    });
  });

  describe("given an unknown symbol", () => {
    it.each(["logo", "constructor"])(
      "draws the first symbol of the first category for %s",
      (symbol) => {
        expect(drawAvatarSymbol(symbol, 22.15, 0.92)).toBe(
          `<g transform="translate(22.15 22.15) scale(0.92)">${AVATAR_SYMBOL_DRAWINGS.eu}</g>`,
        );
      },
    );
  });
});
