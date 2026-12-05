import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { getAvatarPaints } from "./getAvatarPaints";

const CONFIG: AvatarConfig = {
  style: "01",
  symbol: "rose",
  preset: "m",
  parts: AVATAR_PRESETS.m.parts,
  colors: { skin: "skin1", hair: "dark", clothing: "navy", neck: "athRed" },
};

describe("getAvatarPaints()", () => {
  describe("given the chosen swatches", () => {
    it("paints each slot with its swatch, and the shade beside it", () => {
      expect(getAvatarPaints(CONFIG)).toEqual({
        skin: "#FCE6D6",
        skinShade: "#EDCBB4",
        hair: "#3A2719",
        hairShade: "#2A1C12",
        clothing: "#24364F",
        neck: "#E43235",
      });
    });
  });

  describe("given an unknown swatch, or none, in a slot of the preset", () => {
    it("paints the slot with the preset's swatch", () => {
      expect(
        getAvatarPaints({
          ...CONFIG,
          preset: "f",
          colors: { skin: "skin9", hair: "constructor" },
        }),
      ).toEqual({
        skin: "#F3CEB4",
        skinShade: "#E2B497",
        hair: "#653F26",
        hairShade: "#4A2C19",
        clothing: "#2E8A52",
      });
    });
  });
});
