import { describe, expect, it } from "vitest";

import { AVATAR_HEAD_DRAWINGS } from "@/constants/avatar/avatarHeadDrawings";
import { AVATAR_OUTFIT_DRAWINGS } from "@/constants/avatar/avatarOutfitDrawings";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { pickAvatarPart } from "./pickAvatarPart";

const M: AvatarConfig = {
  style: "01",
  symbol: "rose",
  preset: "m",
  parts: { ...AVATAR_PRESETS.m.parts, face: "long", glasses: "round" },
  colors: AVATAR_PRESETS.m.colors,
};
const { face, hair, hairFront, facialHair } = AVATAR_HEAD_DRAWINGS;
const { glasses, mouth } = AVATAR_OUTFIT_DRAWINGS;
const withParts = (parts: Record<string, string>): AvatarConfig => ({
  ...M,
  parts: { ...M.parts, ...parts },
});

describe("pickAvatarPart()", () => {
  describe("given a known part id", () => {
    it("gives its drawing", () => {
      expect(pickAvatarPart(M, "face", face)).toBe(face.long);
      expect(pickAvatarPart(M, "glasses", glasses)).toBe(glasses.round);
    });
  });

  describe("given an unknown part id", () => {
    it("falls back to the preset's part", () => {
      const config = withParts({ face: "triangle", hair: "constructor" });

      expect(pickAvatarPart(config, "face", face)).toBe(face.oval);
      expect(pickAvatarPart(config, "hair", hair)).toBe(hair.crop);
    });

    it("leaves out an optional part the preset does not have", () => {
      expect(
        pickAvatarPart(withParts({ glasses: "monocle" }), "glasses", glasses),
      ).toBeUndefined();
    });
  });

  describe("given no part id", () => {
    it("draws the preset's part of a slot that is not optional", () => {
      const { mouth: _, ...parts } = M.parts;

      expect(pickAvatarPart({ ...M, parts }, "mouth", mouth)).toBe(mouth.smile);
    });

    it("leaves out an optional part, absent or stored as none", () => {
      const { facialHair: _, ...parts } = M.parts;

      expect(
        pickAvatarPart({ ...M, parts }, "facialHair", facialHair),
      ).toBeUndefined();
      expect(
        pickAvatarPart(
          withParts({ facialHair: "none" }),
          "facialHair",
          facialHair,
        ),
      ).toBeUndefined();
    });
  });

  describe("given a slot of the other preset", () => {
    it("draws nothing", () => {
      expect(
        pickAvatarPart(
          withParts({ hairFront: "fringe" }),
          "hairFront",
          hairFront,
        ),
      ).toBeUndefined();
    });
  });
});
