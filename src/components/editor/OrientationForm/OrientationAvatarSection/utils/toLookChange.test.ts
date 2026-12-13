import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { toLookChange } from "./toLookChange";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "rose",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

describe("toLookChange()", () => {
  describe("given a style of the figure", () => {
    it("is the avatar in that style, the rest kept", () => {
      expect(toLookChange("04", FIGURE)).toEqual({
        look: "avatar",
        avatar: { ...FIGURE, style: "04" },
      });
    });
  });

  describe("given the icon, the party or the own look", () => {
    it("is that look alone", () => {
      expect(toLookChange("icon", FIGURE)).toEqual({ look: "icon" });
      expect(toLookChange("party", FIGURE)).toEqual({ look: "party" });
      expect(toLookChange("own", FIGURE)).toEqual({ look: "own" });
    });
  });
});
