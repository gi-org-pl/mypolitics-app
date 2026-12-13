import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import { ORIENTATION_ICON_FILL } from "@/constants/orientation-icon/orientationIcons";

import { drawAvatarStyle05 } from "./drawAvatarStyle05";
import { drawAvatarSymbol } from "./drawAvatarSymbol";

describe("drawAvatarStyle05()", () => {
  describe("given an avatar of style 05", () => {
    it("draws the symbol's icon on the disc colour as the app draws an icon, with no figure", () => {
      expect(
        drawAvatarStyle05(
          { style: "05", symbol: "coin", preset: "m", ...AVATAR_PRESETS.m },
          "#4c75b2",
        ),
      ).toBe(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#4c75b2"/>${drawAvatarSymbol("fa-coins", 16, 32 * ORIENTATION_ICON_FILL, "#4c75b2")}</svg>`,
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
