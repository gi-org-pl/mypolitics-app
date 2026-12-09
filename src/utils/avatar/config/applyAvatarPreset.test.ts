import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";

import { applyAvatarPreset } from "./applyAvatarPreset";

describe("applyAvatarPreset()", () => {
  describe("given K on an avatar of M", () => {
    it("takes K's parts and colours, keeping the style and the symbol", () => {
      const config = applyAvatarPreset(
        {
          style: "01",
          symbol: "leaf",
          preset: "m",
          parts: { face: "square", glasses: "rect" },
          colors: { hair: "grey" },
        },
        "f",
      );

      expect(config).toEqual({
        style: "01",
        symbol: "leaf",
        preset: "f",
        ...AVATAR_PRESETS.f,
      });
    });
  });
});
