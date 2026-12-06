import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { isSameAvatar } from "./isSameAvatar";

const avatar: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

describe("isSameAvatar()", () => {
  describe("given the same keys set in another order", () => {
    it("is the same avatar", () => {
      const reordered: AvatarConfig = {
        ...avatar,
        parts: Object.fromEntries(Object.entries(avatar.parts).reverse()),
      };

      expect(isSameAvatar(avatar, reordered)).toBe(true);
    });
  });

  describe("given avatars that differ in one key", () => {
    it.each<[string, AvatarConfig]>([
      ["the style", { ...avatar, style: "04" }],
      ["the symbol", { ...avatar, symbol: "rose" }],
      ["a part", { ...avatar, parts: { ...avatar.parts, hair: "buzz" } }],
      ["a colour", { ...avatar, colors: { ...avatar.colors, skin: "skin5" } }],
    ])("is another avatar when %s changes", (_, other) => {
      expect(isSameAvatar(avatar, other)).toBe(false);
    });
  });
});
