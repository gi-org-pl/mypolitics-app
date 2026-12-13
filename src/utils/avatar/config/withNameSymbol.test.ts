import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { withNameSymbol } from "./withNameSymbol";

const avatar: AvatarConfig = {
  style: "01",
  symbol: "",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

describe("withNameSymbol()", () => {
  describe("given an avatar whose symbol was never chosen", () => {
    it("takes the best match for the name, keeping the rest", () => {
      expect(withNameSymbol(avatar, "Niskie podatki")).toEqual({
        ...avatar,
        symbol: "fa-coins",
      });
    });
  });

  describe("given an avatar with a chosen symbol", () => {
    it("is the same avatar, whatever the name", () => {
      const chosen = { ...avatar, symbol: "mp-rose" };

      expect(withNameSymbol(chosen, "Niskie podatki")).toBe(chosen);
    });
  });
});
