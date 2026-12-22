import { describe, expect, it } from "vitest";

import type { QuizOrientation } from "@/types/orientation";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { readAvatarConfig } from "@/utils/avatar/config/readAvatarConfig";
import { toAvatarConfigPairs } from "@/utils/avatar/config/toAvatarConfigPairs";
import { toOrientationFormLook } from "@/utils/quiz-draft/toOrientationFormLook";

import { toDraftOrientation } from "./toDraftOrientation";

const ID = "00000000-0000-4000-8000-0000000000a1";
const identity: QuizOrientation = {
  id: ID,
  type: "identity",
  color: "#4E8EAC",
  nameForms: { masculine: "Rowerzysta", feminine: "Rowerzystka" },
  imageUrlForms: {
    masculine: "https://example.org/m.png",
    feminine: "https://example.org/f.png",
  },
  slogan: "Na dwóch kółkach",
  websiteUrl: "https://example.org",
  isHidden: true,
  isOfficial: true,
  linkedOrientationIds: ["x"],
};

describe("toDraftOrientation()", () => {
  describe("given an identity with gendered forms and packed properties", () => {
    it("keeps every one of them as a key", () => {
      expect(
        toDraftOrientation(
          { pl: identity, en: { ...identity, slogan: "On two wheels" } },
          "pl",
          3,
        ),
      ).toEqual({
        id: ID,
        kind: "identity",
        position: 3,
        linkedOrientationIds: ["x"],
        config: [
          { key: "color", value: "#4E8EAC" },
          { key: "website", value: "https://example.org" },
          { key: "image.m", value: "https://example.org/m.png" },
          { key: "image.f", value: "https://example.org/f.png" },
          { key: "hidden", value: true },
          { key: "official", value: true },
        ],
        copies: [
          { key: "name.m", lang: "pl", value: "Rowerzysta" },
          { key: "name.m", lang: "en", value: "Rowerzysta" },
          { key: "name.f", lang: "pl", value: "Rowerzystka" },
          { key: "name.f", lang: "en", value: "Rowerzystka" },
          { key: "slogan", lang: "pl", value: "Na dwóch kółkach" },
          { key: "slogan", lang: "en", value: "On two wheels" },
        ],
      });
    });
  });

  describe("given the API's types", () => {
    it("maps every type to its kind of the editor, and a friend to other", () => {
      const kind = (type: QuizOrientation["type"]) =>
        toDraftOrientation({ pl: { id: ID, type } }, "pl", 0).kind;

      expect(
        [
          "party",
          "ideology",
          "identity",
          "compass",
          "character",
          "value",
          "style",
          "place",
          "person",
          "other",
        ].map((type) => kind(type as QuizOrientation["type"])),
      ).toEqual([
        "organisation",
        "idea",
        "identity",
        "pole",
        "character",
        "value",
        "style",
        "place",
        "other",
        "other",
      ]);
    });
  });

  describe("given an orientation with an avatar", () => {
    it("keeps the avatar as the editor's avatar keys", () => {
      const avatar = readAvatarConfig(
        toAvatarConfigPairs(AVATAR_IDENTITIES[0].config),
        "eu",
      );
      const { config } = toDraftOrientation(
        { pl: { ...identity, avatar: { kind: "drawing", config: avatar } } },
        "pl",
        0,
      );

      expect(readAvatarConfig(config, "eu")).toEqual(avatar);
    });
  });

  describe("given an orientation with an emoji avatar", () => {
    it("keeps it as the avatar.emoji key", () => {
      const { config } = toDraftOrientation(
        { pl: { ...identity, avatar: { kind: "emoji", emoji: "\u{1f6b2}" } } },
        "pl",
        0,
      );

      expect(config).toContainEqual({
        key: "avatar.emoji",
        value: "\u{1f6b2}",
      });
    });
  });

  describe("given an orientation drawn with an icon of the app's set", () => {
    it("keeps the icon's id, not the image drawn from it", () => {
      const { config } = toDraftOrientation(
        {
          pl: {
            id: ID,
            type: "ideology",
            name: "Pacyfizm",
            icon: "fa-dove",
            imageUrl: "data:image/svg+xml,%3Csvg/%3E",
          },
        },
        "pl",
        0,
      );

      expect(config).toContainEqual({ key: "icon", value: "fa-dove" });
      expect(config.some(({ key }) => key === "image")).toBe(false);
    });
  });

  describe("given an orientation drawn with a party logo of the asset library", () => {
    it("keeps the logo as the image, which the form opens as the party", () => {
      const { config } = toDraftOrientation(
        {
          pl: {
            id: ID,
            type: "party",
            name: "Partia Razem",
            imageUrl:
              "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp",
          },
        },
        "pl",
        0,
      );

      expect(config).toContainEqual({
        key: "image",
        value:
          "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp",
      });
      expect(toOrientationFormLook(config)).toMatchObject({
        look: "party",
        party:
          "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp",
      });
    });
  });

  describe("given an orientation with no links", () => {
    it("has none", () => {
      expect(
        toDraftOrientation(
          { pl: { id: ID, type: "party", name: "A" } },
          "pl",
          0,
        ).linkedOrientationIds,
      ).toEqual([]);
    });
  });
});
