import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { getWornNeckwear } from "./getWornNeckwear";

const avatarOf = (overrides: Partial<AvatarConfig>): AvatarConfig => ({
  style: "01",
  symbol: "bicycle",
  preset: "m",
  ...AVATAR_PRESETS.m,
  ...overrides,
});

describe("getWornNeckwear()", () => {
  describe("given a figure with a neckwear symbol", () => {
    it("is the symbol's neckwear, with its colour where the symbol fixes it", () => {
      expect(getWornNeckwear(avatarOf({ symbol: "bowtie" }))).toEqual({
        part: "bowtie",
        color: "black",
      });
      expect(getWornNeckwear(avatarOf({ symbol: "stripedTie" }))).toEqual({
        part: "stripedTie",
      });
    });
  });

  describe("given another symbol, a chest symbol or another style", () => {
    it("is nothing", () => {
      expect(getWornNeckwear(avatarOf({}))).toBeUndefined();
      expect(getWornNeckwear(avatarOf({ symbol: "cross" }))).toBeUndefined();
      expect(
        getWornNeckwear(avatarOf({ symbol: "bowtie", style: "04" })),
      ).toBeUndefined();
    });
  });
});
