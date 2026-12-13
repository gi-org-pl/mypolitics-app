import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import { toShownLook } from "./toShownLook";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

describe("toShownLook()", () => {
  describe("given the avatar", () => {
    it("draws the figure, its symbol the name's best match while none is chosen", () => {
      expect(
        toShownLook(
          { look: "avatar", avatar: FIGURE, icon: "", party: "" },
          "Niskie podatki",
          "#4c75b2",
        ),
      ).toEqual({
        avatar: { kind: "drawing", config: { ...FIGURE, symbol: "fa-coins" } },
      });
    });
  });

  describe("given the icon", () => {
    it("draws the chosen icon on the colour", () => {
      expect(
        toShownLook(
          { look: "icon", avatar: FIGURE, icon: "fa-dove", party: "" },
          "Niskie podatki",
          "#4c75b2",
        ),
      ).toEqual({ imageUrl: toOrientationIconUrl("fa-dove", "#4c75b2") });
    });

    it("draws the name's best match while none is chosen", () => {
      expect(
        toShownLook(
          { look: "icon", avatar: FIGURE, icon: "", party: "" },
          "Niskie podatki",
          "#4c75b2",
        ),
      ).toEqual({ imageUrl: toOrientationIconUrl("fa-coins", "#4c75b2") });
    });
  });

  describe("given the party look", () => {
    it("draws the chosen logo", () => {
      const tile =
        "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp";

      expect(
        toShownLook(
          { look: "party", avatar: FIGURE, icon: "", party: tile },
          "Razem",
          "#4c75b2",
        ),
      ).toEqual({ imageUrl: tile });
    });

    it("draws a ballot on the colour while none is chosen", () => {
      expect(
        toShownLook(
          { look: "party", avatar: FIGURE, icon: "", party: "" },
          "Razem",
          "#4c75b2",
        ),
      ).toEqual({
        imageUrl: toOrientationIconUrl("fa-check-to-slot", "#4c75b2"),
      });
    });
  });

  describe("given the own look", () => {
    it("draws the emoji", () => {
      expect(
        toShownLook(
          {
            look: "own",
            avatar: FIGURE,
            icon: "",
            party: "",
            own: { kind: "emoji", emoji: "🚲" },
          },
          "Rower",
          undefined,
        ),
      ).toEqual({ avatar: { kind: "emoji", emoji: "🚲" } });
    });

    it("draws the image from the app's own image host", () => {
      expect(
        toShownLook(
          {
            look: "own",
            avatar: FIGURE,
            icon: "",
            party: "",
            own: { kind: "image", address: "https://example.org/logo.png" },
          },
          "Partia",
          undefined,
        ),
      ).toEqual({ imageUrl: "https://example.org/logo.png" });
    });
  });
});
