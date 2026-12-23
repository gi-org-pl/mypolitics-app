import { describe, expect, it } from "vitest";
import type { OrientationDraft } from "@/types/quiz-draft";
import { readAvatarConfig } from "@/utils/avatar/config/readAvatarConfig";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import { toAppOrientation } from "./toAppOrientation";

const orientation: OrientationDraft = {
  id: "00000000-0000-4000-8000-0000000000a1",
  kind: "identity",
  position: 0,
  linkedOrientationIds: [],
  config: [
    { key: "color", value: "#4E8EAC" },
    { key: "image.f", value: "https://example.org/f.png" },
    { key: "hidden", value: true },
  ],
  copies: [
    { key: "name", lang: "pl", value: "Rowerzysta" },
    { key: "name.f", lang: "pl", value: "Rowerzystka" },
    { key: "slogan", lang: "en", value: "On two wheels" },
  ],
};

describe("toAppOrientation()", () => {
  describe("given an orientation with forms and marks", () => {
    it("returns the app's orientation in that language", () => {
      expect(toAppOrientation(orientation, "en", "pl")).toEqual({
        id: orientation.id,
        type: "identity",
        name: "Rowerzysta",
        nameForms: { masculine: undefined, feminine: "Rowerzystka" },
        imageUrl: undefined,
        imageUrlForms: {
          masculine: undefined,
          feminine: "https://example.org/f.png",
        },
        color: "#4E8EAC",
        description: undefined,
        fullDescription: undefined,
        slogan: "On two wheels",
        websiteUrl: undefined,
        isOfficial: false,
        isHidden: true,
        explanation: undefined,
        linkedOrientationIds: [],
      });
    });
  });

  describe("given images of a store quizzes keep their images in", () => {
    it("reads them from the app's own image host", () => {
      const { imageUrl, imageUrlForms } = toAppOrientation(
        {
          ...orientation,
          config: [
            {
              key: "image",
              value:
                "https://orlow.fra1.digitaloceanspaces.com/mypolitics2/a.png",
            },
            {
              key: "image.m",
              value: "https://files.mypolitics.pl/mypolitics-3/m.png?123",
            },
          ],
        },
        "pl",
        "pl",
      );

      expect(imageUrl).toBe("https://files.mypolitics.pl/mypolitics2/a.png");
      expect(imageUrlForms).toEqual({
        masculine: "https://files.mypolitics.pl/mypolitics-3/m.png",
        feminine: undefined,
      });
    });
  });

  describe("given a colour", () => {
    it("draws a palette id in the palette's colour", () => {
      const withColor = (value: string | number) =>
        toAppOrientation(
          { ...orientation, config: [{ key: "color", value }] },
          "pl",
          "pl",
        ).color;

      expect(withColor(22)).toBe("#4C75B2");
      expect(withColor(99)).toBeUndefined();
      expect(withColor("#FFFFFF")).toBeUndefined();
    });
  });

  describe("given each kind", () => {
    it("maps every kind of the editor to the app's type, and an unknown one to other", () => {
      expect(
        [
          "organisation",
          "idea",
          "identity",
          "pole",
          "value",
          "character",
          "style",
          "place",
          "other",
          "planet",
          "constructor",
        ].map(
          (kind) => toAppOrientation({ ...orientation, kind }, "pl", "pl").type,
        ),
      ).toEqual([
        "party",
        "ideology",
        "identity",
        "compass",
        "value",
        "character",
        "style",
        "place",
        "other",
        "other",
        "other",
      ]);
    });
  });

  describe("given the id of an icon of the app's set", () => {
    it("draws the icon in place of the image, for the orientation's colour", () => {
      const withIcon: OrientationDraft = {
        ...orientation,
        config: [
          { key: "color", value: "#4E8EAC" },
          { key: "icon", value: "fa-bicycle" },
          { key: "image", value: "https://example.org/bike.png" },
        ],
      };
      const { imageUrl, icon } = toAppOrientation(withIcon, "pl", "pl");

      expect(icon).toBe("fa-bicycle");
      expect(imageUrl).toMatch(/^data:image\/svg\+xml,/);
      expect(decodeURIComponent(imageUrl ?? "")).toContain('color="#fff"');
    });

    it("keeps the image for an id the set does not have", () => {
      const withUnknownIcon: OrientationDraft = {
        ...orientation,
        config: [
          { key: "icon", value: "fa-no-such-icon" },
          { key: "image", value: "https://example.org/bike.png" },
        ],
      };

      expect(toAppOrientation(withUnknownIcon, "pl", "pl").imageUrl).toBe(
        "https://example.org/bike.png",
      );
    });
  });

  describe("given avatar keys", () => {
    it("reads the avatar, falling back per key - the symbol to the best match for the name", () => {
      const withAvatar: OrientationDraft = {
        ...orientation,
        config: [
          ...orientation.config,
          { key: "avatar.style", value: "01" },
          { key: "avatar.part.face", value: "triangle" },
        ],
      };

      expect(toAppOrientation(withAvatar, "pl", "pl").avatar).toEqual({
        kind: "drawing",
        config: readAvatarConfig(withAvatar.config, "fa-bicycle"),
      });
      expect(toAppOrientation(withAvatar, "pl", "pl").avatar).toMatchObject({
        config: { style: "01", symbol: "fa-bicycle", parts: { face: "oval" } },
      });
    });

    it("reads an emoji avatar in place of the drawing", () => {
      expect(
        toAppOrientation(
          {
            ...orientation,
            config: [
              { key: "avatar.style", value: "01" },
              { key: "avatar.emoji", value: "\u{1f6b2}" },
            ],
          },
          "pl",
          "pl",
        ).avatar,
      ).toEqual({ kind: "emoji", emoji: "\u{1f6b2}" });
    });
  });

  describe("given no avatar key", () => {
    it("has no avatar - the image is drawn", () => {
      expect(toAppOrientation(orientation, "pl", "pl").avatar).toBeUndefined();
    });
  });

  describe("given no look of its own - no avatar, no icon and no image", () => {
    it("is drawn with the icon that fits its name, as the orientation form shows it", () => {
      const { imageUrl, icon } = toAppOrientation(
        {
          ...orientation,
          config: [{ key: "color", value: "#4E8EAC" }],
        },
        "pl",
        "pl",
      );

      expect(icon).toBe("fa-bicycle");
      expect(imageUrl).toBe(toOrientationIconUrl("fa-bicycle", "#4E8EAC"));
    });
  });

  describe("given avatar keys and a name no symbol fits, or no name", () => {
    it("gives the default icon", () => {
      const keys = [{ key: "avatar.style", value: "05" }];

      expect(
        toAppOrientation(
          {
            ...orientation,
            config: keys,
            copies: [{ key: "name", lang: "pl", value: "Kot" }],
          },
          "pl",
          "pl",
        ).avatar,
      ).toMatchObject({ config: { symbol: "fa-star" } });
      expect(
        toAppOrientation(
          { ...orientation, config: keys, copies: [] },
          "pl",
          "pl",
        ).avatar,
      ).toMatchObject({ config: { symbol: "fa-star" } });
    });
  });
});
