import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { isSameOrientationLook } from "./isSameOrientationLook";

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "",
  preset: "m",
  ...AVATAR_PRESETS.m,
};
const look = (
  values: Partial<Parameters<typeof isSameOrientationLook>[0]> = {},
) => ({
  look: "icon" as const,
  avatar: FIGURE,
  icon: "fa-dove",
  party: "",
  name: "Pacyfizm",
  ...values,
});

describe("isSameOrientationLook()", () => {
  describe("given another look", () => {
    it("is false", () => {
      expect(isSameOrientationLook(look({ look: "avatar" }), look(), [])).toBe(
        false,
      );
    });
  });

  describe("given the avatar", () => {
    it("compares the drawings", () => {
      const avatar = look({ look: "avatar" });

      expect(isSameOrientationLook(avatar, avatar, [])).toBe(true);
      expect(
        isSameOrientationLook(
          look({ look: "avatar", avatar: { ...FIGURE, symbol: "rose" } }),
          avatar,
          [],
        ),
      ).toBe(false);
    });
  });

  describe("given the icon", () => {
    it("is true only when the orientation stores that very icon", () => {
      expect(
        isSameOrientationLook(look(), look(), [
          { key: "icon", value: "fa-dove" },
        ]),
      ).toBe(true);
      expect(isSameOrientationLook(look(), look(), [])).toBe(false);
    });

    it("reads an icon never chosen as the best match for the name", () => {
      const following = look({ icon: "" });

      expect(
        isSameOrientationLook(following, following, [
          { key: "icon", value: "fa-peace" },
        ]),
      ).toBe(true);
    });
  });

  describe("given the own look", () => {
    it("is true", () => {
      const own = look({ look: "own" });

      expect(isSameOrientationLook(own, own, [])).toBe(true);
    });
  });

  describe("given the party look", () => {
    const party = look({
      look: "party",
      party:
        "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
    });

    it("is true when the orientation stores that logo", () => {
      expect(
        isSameOrientationLook(party, party, [
          {
            key: "image",
            value:
              "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
          },
        ]),
      ).toBe(true);
    });

    it("is false when it stores another image", () => {
      expect(
        isSameOrientationLook(party, party, [
          { key: "image", value: "https://example.org/logo.png" },
        ]),
      ).toBe(false);
    });
  });
});
