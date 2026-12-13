import { describe, expect, it } from "vitest";

import { toOrientationFormLook } from "./toOrientationFormLook";

describe("toOrientationFormLook()", () => {
  describe("given an icon of the set", () => {
    it("opens as that icon", () => {
      expect(
        toOrientationFormLook([{ key: "icon", value: "fa-dove" }]),
      ).toMatchObject({ look: "icon", icon: "fa-dove", own: undefined });
    });
  });

  describe("given a figure or a silhouette", () => {
    it("opens as the avatar, even with an icon stored, which it would be drawn over", () => {
      const look = toOrientationFormLook([
        { key: "avatar.style", value: "04" },
        { key: "icon", value: "fa-dove" },
      ]);

      expect(look).toMatchObject({ look: "avatar", icon: "" });
      expect(look.avatar.style).toBe("04");
    });
  });

  describe("given an emblem the editor drew before it offered icons", () => {
    it("opens as the icon of its symbol, its avatar as a figure", () => {
      const look = toOrientationFormLook([
        { key: "avatar.style", value: "05" },
        { key: "avatar.symbol", value: "coin" },
      ]);

      expect(look).toMatchObject({ look: "icon", icon: "fa-coins" });
      expect(look.avatar.style).toBe("01");
    });

    it("follows the name with a symbol never chosen", () => {
      expect(
        toOrientationFormLook([{ key: "avatar.style", value: "05" }]),
      ).toMatchObject({ look: "icon", icon: "" });
    });
  });

  describe("given an image", () => {
    it("opens as its own look, keeping the address", () => {
      expect(
        toOrientationFormLook([
          { key: "image", value: " https://example.org/logo.png " },
        ]),
      ).toMatchObject({
        look: "own",
        icon: "",
        own: { kind: "image", address: "https://example.org/logo.png" },
      });
    });
  });

  describe("given an image and an icon", () => {
    it("opens as the icon, which is drawn over the image, and keeps the image as its own look", () => {
      expect(
        toOrientationFormLook([
          { key: "image", value: "https://example.org/logo.png" },
          { key: "icon", value: "fa-leaf" },
        ]),
      ).toMatchObject({
        look: "icon",
        icon: "fa-leaf",
        own: { kind: "image" },
      });
    });
  });

  describe("given an emoji", () => {
    it("opens as its own look", () => {
      expect(
        toOrientationFormLook([{ key: "avatar.emoji", value: "🚲" }]),
      ).toMatchObject({ look: "own", own: { kind: "emoji", emoji: "🚲" } });
    });
  });

  describe("given none of them", () => {
    it("opens as an icon following the name, with a figure to switch to", () => {
      const look = toOrientationFormLook([]);

      expect(look).toMatchObject({ look: "icon", icon: "", own: undefined });
      expect(look.avatar.style).toBe("01");
    });
  });

  describe("given a party logo of the asset library as the image", () => {
    it("opens as the party look, not as its own", () => {
      expect(
        toOrientationFormLook([
          {
            key: "image",
            value:
              "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
          },
        ]),
      ).toEqual(
        expect.objectContaining({
          look: "party",
          icon: "",
          party:
            "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
          own: undefined,
        }),
      );
    });

    it("keeps the logo behind an icon, to switch back to", () => {
      expect(
        toOrientationFormLook([
          {
            key: "image",
            value:
              "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
          },
          { key: "icon", value: "fa-leaf" },
        ]),
      ).toMatchObject({
        look: "icon",
        icon: "fa-leaf",
        party:
          "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
      });
    });
  });
});
