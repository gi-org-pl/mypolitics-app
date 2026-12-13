import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import { toAvatarSymbolIcon } from "@/utils/orientation-icon/toAvatarSymbolIcon";

import { AVATAR_IDENTITIES } from "./avatarIdentities.fixtures";
import { readAvatarConfig } from "./readAvatarConfig";
import { toAvatarConfigPairs } from "./toAvatarConfigPairs";

describe("readAvatarConfig()", () => {
  describe("given every identity of the avatar system, stored as keys", () => {
    it("reads each back unchanged, its old symbol as the icon that stands in for it - every identity is expressible as keys", () => {
      expect(AVATAR_IDENTITIES).toHaveLength(30);

      for (const { config } of AVATAR_IDENTITIES) {
        expect(readAvatarConfig(toAvatarConfigPairs(config), "eu")).toEqual({
          ...config,
          symbol: toAvatarSymbolIcon(config.symbol),
        });
      }
    });
  });

  describe("given an icon of the app's set as the symbol", () => {
    it("reads it as it is", () => {
      expect(
        readAvatarConfig([{ key: "avatar.symbol", value: "mp-bow-tie" }], "")
          .symbol,
      ).toBe("mp-bow-tie");
    });
  });

  describe("given no avatar keys", () => {
    it("is the emblem (05) of the fallback symbol, with the M preset", () => {
      expect(readAvatarConfig([], "bicycle")).toEqual({
        style: "05",
        symbol: "fa-bicycle",
        preset: "m",
        parts: AVATAR_PRESETS.m.parts,
        colors: AVATAR_PRESETS.m.colors,
      });
    });
  });

  describe("given unknown values", () => {
    it("falls back per value and reads the rest", () => {
      const config = readAvatarConfig(
        [
          { key: "avatar.style", value: "09" },
          { key: "avatar.preset", value: "x" },
          { key: "avatar.symbol", value: "unknown" },
          { key: "avatar.part.face", value: "triangle" },
          { key: "avatar.part.top", value: "suit" },
          { key: "avatar.color.hair", value: "green" },
          { key: "avatar.color.clothing", value: "navy" },
          { key: "avatar.part.glasses", value: 3 },
        ],
        "leaf",
      );

      expect(config).toMatchObject({
        style: "05",
        preset: "m",
        symbol: "fa-leaf",
      });
      expect(config.parts).toMatchObject({ face: "oval", top: "suit" });
      expect(config.parts.glasses).toBeUndefined();
      expect(config.colors).toMatchObject({
        hair: "darkBlonde",
        clothing: "navy",
      });
    });
  });

  describe("given the K preset", () => {
    it("reads the hair of K and leaves out the parts of M", () => {
      const config = readAvatarConfig(
        [{ key: "avatar.preset", value: "f" }],
        "eu",
      );

      expect(config.parts).toMatchObject({
        hairFront: "pixie",
        hairBack: "pixie",
      });
      expect(config.parts.hair).toBeUndefined();
      expect(config.parts.facialHair).toBeUndefined();
    });
  });
});
