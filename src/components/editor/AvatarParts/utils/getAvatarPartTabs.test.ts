import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig, AvatarPreset, AvatarStyle } from "@/types/avatar";

import { getAvatarPartTabs } from "./getAvatarPartTabs";

const avatarOf = (
  style: AvatarStyle,
  preset: AvatarPreset,
  parts: Record<string, string> = {},
): AvatarConfig => ({
  style,
  symbol: "bicycle",
  preset,
  parts: { ...AVATAR_PRESETS[preset].parts, ...parts },
  colors: { ...AVATAR_PRESETS[preset].colors },
});
const rows = (config: AvatarConfig) =>
  Object.fromEntries(
    getAvatarPartTabs(config).map(({ id, parts, colors }) => [
      id,
      [...parts, ...colors.map((slot) => `color.${slot}`)],
    ]),
  );

describe("getAvatarPartTabs()", () => {
  describe("given a figure (01) of M with the preset's parts", () => {
    it("offers every tab, with the colours of what is worn only", () => {
      expect(rows(avatarOf("01", "m"))).toEqual({
        face: ["face", "mouth"],
        skin: ["color.skin"],
        hair: ["hair", "color.hair"],
        facialHair: ["facialHair", "color.facialHair"],
        glasses: ["glasses"],
        earrings: ["earrings"],
        top: ["top", "color.clothing"],
        neck: ["neck"],
      });
    });
  });

  describe("given a figure (01) of K wearing a tie, earrings and a blazer", () => {
    it("adds their colours and leaves facial hair out", () => {
      const tabs = rows(
        avatarOf("01", "f", { neck: "tie", earrings: "stud", top: "blazer" }),
      );

      expect(tabs).not.toHaveProperty("facialHair");
      expect(tabs.hair).toEqual(["hairFront", "hairBack", "color.hair"]);
      expect(tabs.neck).toEqual(["neck", "color.neck"]);
      expect(tabs.earrings).toEqual(["earrings", "color.earrings"]);
      expect(tabs.top).toEqual(
        expect.arrayContaining([
          "top",
          "color.clothing",
          "color.clothingInner",
        ]),
      );
    });
  });

  describe("given a figure wearing its symbol's neckwear", () => {
    it("offers no neckwear and no colour for it - the symbol's tie has its own colours", () => {
      const striped = {
        ...avatarOf("01", "m", { neck: "tie" }),
        symbol: "stripedTie",
      };
      const bowtie = { ...avatarOf("01", "m"), symbol: "bowtie" };

      expect(rows(striped)).not.toHaveProperty("neck");
      expect(rows(bowtie)).not.toHaveProperty("neck");
    });
  });

  describe("given a silhouette (04)", () => {
    it("offers the face, the hair and facial hair for M, without colours", () => {
      expect(rows(avatarOf("04", "m"))).toEqual({
        face: ["face"],
        hair: ["hair"],
        facialHair: ["facialHair"],
      });
      expect(Object.keys(rows(avatarOf("04", "f")))).toEqual(["face", "hair"]);
    });
  });

  describe("given an emblem (05)", () => {
    it("offers nothing", () => {
      expect(getAvatarPartTabs(avatarOf("05", "m"))).toEqual([]);
    });
  });
});
