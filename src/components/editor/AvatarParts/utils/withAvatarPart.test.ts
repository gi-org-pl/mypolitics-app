import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { withAvatarPart } from "./withAvatarPart";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

describe("withAvatarPart()", () => {
  describe("given a part", () => {
    it("changes that part only", () => {
      expect(withAvatarPart(FIGURE, "glasses", "round")).toEqual({
        ...FIGURE,
        parts: { ...FIGURE.parts, glasses: "round" },
      });
    });
  });

  describe("given none", () => {
    it("leaves the part out", () => {
      expect(
        withAvatarPart(FIGURE, "facialHair", "none").parts,
      ).not.toHaveProperty("facialHair");
    });
  });
});
