import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import { toLookChoices } from "./toLookChoices";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "coin",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

describe("toLookChoices()", () => {
  describe("given an orientation that came with nothing of its own", () => {
    it("gives the figure, the silhouette, the icon and the party, each drawn as it would draw the orientation", () => {
      const choices = toLookChoices(
        { look: "avatar", avatar: FIGURE, icon: "fa-dove", party: "" },
        "Pacyfizm",
        "#4c75b2",
      );

      expect(choices.map(({ value }) => value)).toEqual([
        "01",
        "04",
        "icon",
        "party",
      ]);
      expect(choices[1].look).toEqual({
        avatar: { kind: "drawing", config: { ...FIGURE, style: "04" } },
      });
      expect(choices[2].look).toEqual({
        imageUrl: toOrientationIconUrl("fa-dove", "#4c75b2"),
      });
      expect(choices[3].look).toEqual({
        imageUrl: toOrientationIconUrl("fa-check-to-slot", "#4c75b2"),
      });
    });
  });

  describe("given an orientation that came with its own image", () => {
    it("adds a tile for it", () => {
      const choices = toLookChoices(
        {
          look: "icon",
          avatar: FIGURE,
          icon: "",
          party: "",
          own: { kind: "image", address: "https://example.org/logo.png" },
        },
        "Partia",
        "#4c75b2",
      );

      expect(choices.map(({ value }) => value)).toEqual([
        "01",
        "04",
        "icon",
        "party",
        "own",
      ]);
      expect(choices[4].look).toEqual({
        imageUrl: "https://example.org/logo.png",
      });
    });
  });
});
