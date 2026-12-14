import { describe, expect, it } from "vitest";

import {
  ORIENTATION_COLOR_ORDER,
  ORIENTATION_PALETTE,
} from "@/constants/color";
import { NO_SURVEY_API_FEATURES } from "@/constants/draft-store";
import { orientationResponseSchema } from "@/services/api/schemas/orientation";
import { toQuizOrientation } from "@/services/api/utils/orientation/toQuizOrientation";
import type { OrientationDraft } from "@/types/quiz-draft";
import type { SurveyApiFeatures } from "@/types/survey-publish";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";

import { toOrientationRequest } from "./toOrientationRequest";

const ID = "00000000-0000-4000-8000-0000000000a1";
const LINKED_ID = "00000000-0000-4000-8000-0000000000a2";
const languages = { default: "pl", supported: ["pl", "en"] };
const BASE = NO_SURVEY_API_FEATURES;
const WITH_ICON: SurveyApiFeatures = {
  orientationIcon: true,
  editorKeys: false,
};
const FULL: SurveyApiFeatures = { orientationIcon: true, editorKeys: true };

const orientation = (
  overrides: Partial<OrientationDraft> = {},
): OrientationDraft => ({
  id: ID,
  kind: "organisation",
  position: 0,
  linkedOrientationIds: [],
  config: [],
  copies: [{ key: "name", lang: "pl", value: "Partia" }],
  ...overrides,
});

const RICH = orientation({
  linkedOrientationIds: [LINKED_ID],
  config: [
    { key: "color", value: "#4e8eac" },
    { key: "website", value: "https://partia.example.com" },
    { key: "image.m", value: "https://cdn.example.com/m.png" },
    { key: "image.f", value: "https://cdn.example.com/f.png" },
    { key: "hidden", value: true },
    { key: "official", value: true },
  ],
  copies: [
    { key: "name", lang: "pl", value: "Partia" },
    { key: "name.m", lang: "pl", value: "Kandydat" },
    { key: "name.f", lang: "pl", value: "Kandydatka" },
    { key: "name.m", lang: "en", value: "Candidate" },
    { key: "slogan", lang: "pl", value: "Naprzód" },
    { key: "description", lang: "pl", value: "Krótko" },
    { key: "description", lang: "en", value: "Short" },
    { key: "fullDescription", lang: "pl", value: "Długo" },
    { key: "explanation", lang: "en", value: "Because" },
  ],
});

// The request as the API answers it in one language.
const readBack = (
  request: ReturnType<typeof toOrientationRequest>,
  lang: "pl" | "en",
) =>
  toQuizOrientation(
    orientationResponseSchema.parse({
      ...request,
      generalName: request.generalName[lang],
      description: request.description[lang],
      explanation: request.explanation?.[lang],
      copies: request.copies?.map(({ key, value }) => ({
        key,
        value: value[lang] ?? value.pl,
      })),
    }),
    { isOfficialQuiz: true },
  );

describe("toOrientationRequest()", () => {
  describe("given an orientation with every key the editor has", () => {
    describe("when the API has the editor's lists", () => {
      const request = toOrientationRequest(RICH, languages, FULL);

      it("sends plain texts in the API's fields and every other key in the lists", () => {
        expect(request).toEqual({
          id: ID,
          type: "PARTY",
          generalName: { pl: "Partia", en: "Partia" },
          description: { pl: "Krótko", en: "Short" },
          color: "#4E8EAC",
          explanation: { pl: "Because", en: "Because" },
          config: [
            { key: "website", value: "https://partia.example.com" },
            { key: "image.m", value: "https://cdn.example.com/m.png" },
            { key: "image.f", value: "https://cdn.example.com/f.png" },
            { key: "hidden", value: true },
            { key: "official", value: true },
          ],
          copies: [
            { key: "name.m", value: { pl: "Kandydat", en: "Candidate" } },
            { key: "name.f", value: { pl: "Kandydatka" } },
            { key: "slogan", value: { pl: "Naprzód" } },
            { key: "fullDescription", value: { pl: "Długo" } },
          ],
          linkedOrientations: [LINKED_ID],
        });
      });

      it("packs nothing as JSON", () => {
        expect(JSON.stringify(request)).not.toContain('\\"');
      });

      it("reads back as the same orientation in the app", () => {
        expect(readBack(request, "en")).toEqual({
          id: ID,
          type: "party",
          name: undefined,
          nameForms: { masculine: "Candidate", feminine: "Kandydatka" },
          imageUrl: undefined,
          imageUrlForms: {
            masculine: "https://cdn.example.com/m.png",
            feminine: "https://cdn.example.com/f.png",
          },
          color: "#4E8EAC",
          description: "Short",
          fullDescription: "Długo",
          slogan: "Naprzód",
          websiteUrl: "https://partia.example.com",
          isOfficial: true,
          isHidden: true,
          explanation: "Because",
          avatar: undefined,
          icon: undefined,
        });
      });
    });

    describe("when the API has none of the added fields", () => {
      const request = toOrientationRequest(RICH, languages, BASE);

      it("sends only the fields every API version takes, as plain texts", () => {
        expect(request).toEqual({
          id: ID,
          type: "PARTY",
          generalName: { pl: "Partia", en: "Partia" },
          description: { pl: "Krótko", en: "Short" },
          color: "#4E8EAC",
          explanation: { pl: "Because", en: "Because" },
          linkedOrientations: [LINKED_ID],
        });
      });
    });
  });

  describe("given an orientation with only its name", () => {
    it("sends the name as the description, the first colour of a new orientation, and the icon that fits its name", () => {
      expect(toOrientationRequest(orientation(), languages, WITH_ICON)).toEqual(
        {
          id: ID,
          type: "PARTY",
          generalName: { pl: "Partia", en: "Partia" },
          description: { pl: "Partia", en: "Partia" },
          color: ORIENTATION_PALETTE[ORIENTATION_COLOR_ORDER[0] - 1],
          icon: getNameIcon("Partia"),
          linkedOrientations: [],
        },
      );
    });
  });

  describe("given an orientation with a single image and a palette colour", () => {
    it("sends the image as a plain address and the palette's colour", () => {
      const request = toOrientationRequest(
        orientation({
          config: [
            { key: "image", value: "https://cdn.example.com/logo.png" },
            { key: "color", value: 2 },
          ],
        }),
        languages,
        BASE,
      );

      expect(request.logoUrl).toBe("https://cdn.example.com/logo.png");
      expect(request.color).toBe(ORIENTATION_PALETTE[1]);
    });
  });

  describe("given a party logo of the asset library", () => {
    it("sends its address as the image, and reads back as that logo", () => {
      const address =
        "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp";
      const request = toOrientationRequest(
        orientation({ config: [{ key: "image", value: address }] }),
        languages,
        BASE,
      );

      expect(request.logoUrl).toBe(address);
      expect(readBack(request, "pl").imageUrl).toBe(address);
    });
  });

  describe("given an icon of the app's set", () => {
    const draft = orientation({
      config: [
        { key: "icon", value: "fa-dove" },
        { key: "image", value: "https://cdn.example.com/logo.png" },
        { key: "color", value: 2 },
      ],
    });

    it("sends its id as the icon to an API that has the field, beside the image address, and reads back as that icon", () => {
      const request = toOrientationRequest(draft, languages, WITH_ICON);

      expect(request.icon).toBe("fa-dove");
      expect(request.logoUrl).toBe("https://cdn.example.com/logo.png");
      expect(readBack(request, "pl").icon).toBe("fa-dove");
    });

    it("sends no icon, and never its id as the image, to an API without the field", () => {
      const request = toOrientationRequest(draft, languages, BASE);

      expect(request).not.toHaveProperty("icon");
      expect(request.logoUrl).toBe("https://cdn.example.com/logo.png");
    });

    it("sends no icon for an id the set does not have", () => {
      expect(
        toOrientationRequest(
          orientation({
            config: [
              { key: "icon", value: "fa-no-such-icon" },
              { key: "image", value: "https://cdn.example.com/logo.png" },
            ],
          }),
          languages,
          WITH_ICON,
        ),
      ).not.toHaveProperty("icon");
    });
  });

  describe("given an avatar", () => {
    it("sends it as its string and no icon, which the avatar is drawn over", () => {
      const request = toOrientationRequest(
        orientation({
          config: [
            { key: "icon", value: "fa-dove" },
            { key: "avatar.emoji", value: "🚲" },
          ],
        }),
        languages,
        FULL,
      );

      expect(request.avatar).toMatch(/^1;\d+;/);
      expect(request).not.toHaveProperty("icon");
      expect(request.config).toEqual([]);
      expect(readBack(request, "pl").avatar).toEqual({
        kind: "emoji",
        emoji: "🚲",
      });
    });
  });

  describe.each(["local:avatar", "http://cdn.example.com/logo.png", "fa-dove"])(
    "given the image %s, which is not an https address",
    (image) => {
      it("sends no image", () => {
        expect(
          toOrientationRequest(
            orientation({ config: [{ key: "image", value: image }] }),
            languages,
            FULL,
          ),
        ).not.toHaveProperty("logoUrl");
      });
    },
  );

  describe("given a gendered orientation without a plain name or description", () => {
    it.each([
      ["name.m", "Kandydat"],
      ["name.f", "Kandydatka"],
    ])("names and describes it by its %s form", (key, name) => {
      const request = toOrientationRequest(
        orientation({ copies: [{ key, lang: "pl", value: name }] }),
        languages,
        BASE,
      );

      expect(request.generalName.pl).toBe(name);
      expect(request.description.pl).toBe(name);
    });

    it("sends an empty name and description when it has no name at all", () => {
      const request = toOrientationRequest(
        orientation({ copies: [] }),
        languages,
        BASE,
      );

      expect(request.generalName.pl).toBe("");
      expect(request.description.pl).toBe("");
    });
  });

  describe.each([
    ["organisation", "PARTY", "PARTY"],
    ["idea", "IDEOLOGY", "IDEOLOGY"],
    ["identity", "IDENTITY", "IDENTITY"],
    ["pole", "COMPASS", "COMPASS"],
    ["character", "PERSON", "IDEOLOGY"],
    ["value", "VALUE", "IDEOLOGY"],
    ["style", "STYLE", "IDEOLOGY"],
    ["place", "PLACE", "IDEOLOGY"],
    ["other", "OTHER", "IDEOLOGY"],
    ["unknown-kind", "OTHER", "IDEOLOGY"],
  ])("given an orientation of the kind %s", (kind, type, baseType) => {
    it(`sends the type ${type} to an API with the added types, and ${baseType} to one without them`, () => {
      expect(
        toOrientationRequest(orientation({ kind }), languages, WITH_ICON).type,
      ).toBe(type);
      expect(
        toOrientationRequest(orientation({ kind }), languages, BASE).type,
      ).toBe(baseType);
    });
  });

  describe("given a kind the API has a type for", () => {
    it.each([
      ["character", "character"],
      ["value", "value"],
      ["place", "place"],
    ])("reads the kind %s back as the type %s", (kind, type) => {
      const request = toOrientationRequest(
        orientation({ kind }),
        languages,
        WITH_ICON,
      );

      expect(readBack(request, "pl").type).toBe(type);
    });
  });
});
