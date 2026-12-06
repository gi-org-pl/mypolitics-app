import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import { AVATAR_SYMBOL_DRAWINGS } from "@/constants/avatar/avatarSymbolDrawings";

import { drawAvatarStyle05 } from "./drawAvatarStyle05";

describe("drawAvatarStyle05()", () => {
  describe("given an avatar of style 05", () => {
    it("draws the symbol large on a light tint of the disc colour, with no figure", () => {
      expect(
        drawAvatarStyle05(
          { style: "05", symbol: "coin", preset: "m", ...AVATAR_PRESETS.m },
          "#4c75b2",
        ),
      ).toBe(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#dbe3f0"/><g transform="translate(16 16) scale(1.95)">${AVATAR_SYMBOL_DRAWINGS.coin}</g></svg>`,
      );
    });
  });

  describe("given a disc that is not a hex colour", () => {
    it("draws the disc in it as it is", () => {
      expect(
        drawAvatarStyle05(
          { style: "05", symbol: "coin", preset: "m", ...AVATAR_PRESETS.m },
          "red",
        ),
      ).toContain('<circle cx="16" cy="16" r="16" fill="red"/>');
    });
  });
});
