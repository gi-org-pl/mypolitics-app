import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { getAvatarDrawingKey } from "./getAvatarDrawingKey";

const AVATAR: AvatarConfig = {
  style: "01",
  symbol: "leaf",
  preset: "f",
  ...AVATAR_PRESETS.f,
};

describe("getAvatarDrawingKey()", () => {
  describe("given the same keys in another order", () => {
    it("gives the same key", () => {
      const reversed: AvatarConfig = {
        ...AVATAR,
        parts: Object.fromEntries(Object.entries(AVATAR.parts).reverse()),
        colors: Object.fromEntries(Object.entries(AVATAR.colors).reverse()),
      };

      expect(getAvatarDrawingKey(reversed, "#4E8EAC")).toBe(
        getAvatarDrawingKey(AVATAR, "#4E8EAC"),
      );
    });
  });

  describe("given another disc, style, symbol, part or colour", () => {
    it("gives another key", () => {
      const key = getAvatarDrawingKey(AVATAR, "#4E8EAC");

      for (const other of [
        getAvatarDrawingKey(AVATAR, "#4E8EAD"),
        getAvatarDrawingKey({ ...AVATAR, style: "04" }, "#4E8EAC"),
        getAvatarDrawingKey({ ...AVATAR, symbol: "rose" }, "#4E8EAC"),
        getAvatarDrawingKey(
          { ...AVATAR, parts: { ...AVATAR.parts, face: "long" } },
          "#4E8EAC",
        ),
        getAvatarDrawingKey(
          { ...AVATAR, colors: { ...AVATAR.colors, hair: "dark" } },
          "#4E8EAC",
        ),
      ]) {
        expect(other).not.toBe(key);
      }
    });
  });
});
