import { describe, expect, it } from "vitest";

import { AVATAR_OUTFIT_DRAWINGS } from "@/constants/avatar/avatarOutfitDrawings";

import { getAvatarPartPaints } from "./getAvatarPartPaints";

describe("getAvatarPartPaints()", () => {
  describe("given a drawing with tokens, conditions and defaults", () => {
    it("names every paint once", () => {
      expect(
        getAvatarPartPaints({
          layers: [
            {
              markup: '<path fill="{clothing}"/><path fill="{clothing*0.8}"/>',
            },
            { markup: '<path fill="{trim}"/>', when: "trim" },
            { markup: '<path fill="{white}"/>', unless: "collar" },
          ],
          defaults: { collar: "clothing" },
        }).sort(),
      ).toEqual(["clothing", "collar", "trim", "white"]);
    });
  });

  describe("given parts of the library", () => {
    it("names the colours they are drawn in", () => {
      expect(getAvatarPartPaints(AVATAR_OUTFIT_DRAWINGS.neck.tie)).toContain(
        "neck",
      );
      expect(getAvatarPartPaints(AVATAR_OUTFIT_DRAWINGS.top.tee)).toContain(
        "clothing",
      );
    });
  });
});
