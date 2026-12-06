import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { withAvatarColor } from "./withAvatarColor";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  parts: { ...AVATAR_PRESETS.m.parts },
  colors: { ...AVATAR_PRESETS.m.colors, trim: "gold" },
};

describe("withAvatarColor()", () => {
  describe("given a swatch", () => {
    it("changes that colour only", () => {
      expect(withAvatarColor(FIGURE, "hair", "grey")).toEqual({
        ...FIGURE,
        colors: { ...FIGURE.colors, hair: "grey" },
      });
    });
  });

  describe("given the default swatch", () => {
    it("takes the colour out", () => {
      expect(
        withAvatarColor(FIGURE, "trim", "default").colors,
      ).not.toHaveProperty("trim");
    });
  });
});
