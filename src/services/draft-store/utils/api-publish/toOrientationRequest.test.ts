import { describe, expect, it } from "vitest";

import {
  ORIENTATION_COLOR_ORDER,
  ORIENTATION_PALETTE,
} from "@/constants/color";
import { orientationResponseSchema } from "@/services/api/schemas/orientation";
import { toQuizOrientation } from "@/services/api/utils/orientation/toQuizOrientation";
import type { OrientationDraft } from "@/types/quiz-draft";
import { toIconAvatarString } from "@/utils/avatar/string/toIconAvatarString";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";

import { toOrientationRequest } from "./toOrientationRequest";

const ID = "00000000-0000-4000-8000-0000000000a1";
const LINKED_ID = "00000000-0000-4000-8000-0000000000a2";
const languages = { default: "pl", supported: ["pl", "en"] };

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

describe("toOrientationRequest()", () => {
  describe("given an orientation with every field the app reads", () => {
    const draft = orientation({
      linkedOrientationIds: [LINKED_ID],
      config: [
        { key: "color", value: "#4e8eac" },
        { key: "website", value: "https://partia.example.com" },
        { key: "image.m", value: "https://cdn.example.com/m.png" },
        { key: "image.f", value: "https://cdn.example.com/f.png" },
        { key: "hidden", value: true },
        { key: "official", value: true },
        { key: "avatar.style", value: "01" },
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
    const request = toOrientationRequest(draft, languages);

    it("sends every key in its field, and packs only the forms of the name and the feminine image", () => {
      expect(request).toEqual({
        id: ID,
        type: "PARTY",
        generalName: {
          pl: JSON.stringify({
            name: "Partia",
            m: "Kandydat",
            f: "Kandydatka",
            imageF: "https://cdn.example.com/f.png",
          }),
          en: JSON.stringify({
            name: "Partia",
            m: "Candidate",
            f: "Kandydatka",
            imageF: "https://cdn.example.com/f.png",
          }),
        },
        description: { pl: "Krótko", en: "Short" },
        longDescription: { pl: "Długo", en: "Długo" },
        slogan: { pl: "Naprzód", en: "Naprzód" },
        website: "https://partia.example.com",
        color: "#4E8EAC",
        explanation: { pl: "Because", en: "Because" },
        logoUrl: "https://cdn.example.com/m.png",
        avatar: expect.stringMatching(/^1;2;/),
        isHidden: true,
        isOfficial: true,
        linkedOrientations: [LINKED_ID],
      });
    });

    it("reads back as the same orientation in the app", () => {
      const read = toQuizOrientation(
        orientationResponseSchema.parse({
          ...request,
          generalName: request.generalName.en,
          description: request.description.en,
          explanation: request.explanation?.en,
          longDescription: request.longDescription?.en,
          slogan: request.slogan?.en,
        }),
        { isOfficialQuiz: true },
      );

      expect(read).toEqual({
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
        avatar: expect.objectContaining({ kind: "drawing" }),
      });
    });
  });

  describe("given an orientation with only its name", () => {
    const request = toOrientationRequest(orientation(), languages);

    it("sends the plain name, the name as the description, the first colour of a new orientation, unset marks, and the icon that fits its name as the avatar", () => {
      expect(request).toEqual({
        id: ID,
        type: "PARTY",
        generalName: { pl: "Partia", en: "Partia" },
        description: { pl: "Partia", en: "Partia" },
        color: ORIENTATION_PALETTE[ORIENTATION_COLOR_ORDER[0] - 1],
        avatar: toIconAvatarString(getNameIcon("Partia")),
        isHidden: false,
        isOfficial: false,
        linkedOrientations: [],
      });
    });

    it("reads back with its plain name", () => {
      expect(
        toQuizOrientation(
          orientationResponseSchema.parse({
            ...request,
            generalName: request.generalName.pl,
            description: request.description.pl,
          }),
          { isOfficialQuiz: false },
        ),
      ).toMatchObject({
        name: "Partia",
        description: undefined,
        isHidden: false,
        isOfficial: false,
      });
    });
  });

  describe("given an orientation with a single image and a palette colour", () => {
    it("sends the image as it is and the palette's colour", () => {
      const request = toOrientationRequest(
        orientation({
          config: [
            { key: "image", value: "https://cdn.example.com/logo.png" },
            { key: "color", value: 2 },
          ],
        }),
        languages,
      );

      expect(request.logoUrl).toBe("https://cdn.example.com/logo.png");
      expect(request.color).toBe(ORIENTATION_PALETTE[1]);
    });
  });

  describe("given a party logo of the asset library", () => {
    it("sends its address as the image, and reads back as that logo", () => {
      const request = toOrientationRequest(
        orientation({
          config: [
            {
              key: "image",
              value:
                "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp",
            },
          ],
        }),
        languages,
      );

      expect(request.logoUrl).toBe(
        "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp",
      );
      expect(
        toQuizOrientation(
          orientationResponseSchema.parse({
            ...request,
            generalName: request.generalName.pl,
            description: request.description.pl,
            logoUrl: request.logoUrl,
          }),
          { isOfficialQuiz: false },
        ).imageUrl,
      ).toBe(
        "https://assets.mypolitics.pl/assets/library/party-razem.7c45234e.webp",
      );
    });
  });

  describe("given an icon of the app's set", () => {
    it("sends it as the avatar string's icon kind, keeps the image as a plain address, and reads back as that icon", () => {
      const request = toOrientationRequest(
        orientation({
          config: [
            { key: "icon", value: "fa-dove" },
            { key: "image", value: "https://cdn.example.com/logo.png" },
            { key: "color", value: 2 },
          ],
        }),
        languages,
      );

      expect(request.avatar).toBe(toIconAvatarString("fa-dove"));
      expect(request.logoUrl).toBe("https://cdn.example.com/logo.png");
      expect(
        toQuizOrientation(
          orientationResponseSchema.parse({
            id: ID,
            type: "IDEOLOGY",
            generalName: "Partia",
            description: "Partia",
            color: request.color,
            logoUrl: request.logoUrl,
            avatar: request.avatar,
          }),
          { isOfficialQuiz: false },
        ).icon,
      ).toBe("fa-dove");
    });

    it("sends the avatar, which the app draws over the icon, and the image", () => {
      const request = toOrientationRequest(
        orientation({
          config: [
            { key: "icon", value: "fa-dove" },
            { key: "avatar.emoji", value: "🚲" },
            { key: "image", value: "https://cdn.example.com/logo.png" },
          ],
        }),
        languages,
      );

      expect(request.logoUrl).toBe("https://cdn.example.com/logo.png");
      expect(request.avatar).toMatch(/^1;1;/);
    });

    it("sends the image and no avatar for an id the set does not have", () => {
      expect(
        toOrientationRequest(
          orientation({
            config: [
              { key: "icon", value: "fa-no-such-icon" },
              { key: "image", value: "https://cdn.example.com/logo.png" },
            ],
          }),
          languages,
        ),
      ).toEqual(expect.not.objectContaining({ avatar: expect.anything() }));
    });
  });

  describe("given an image that is not a web address", () => {
    it("sends no image", () => {
      expect(
        toOrientationRequest(
          orientation({ config: [{ key: "image", value: "local:avatar" }] }),
          languages,
        ),
      ).not.toHaveProperty("logoUrl");
    });
  });

  describe("given a gendered orientation without a plain name or description", () => {
    it.each([
      ["name.m", "Kandydat"],
      ["name.f", "Kandydatka"],
    ])(
      "describes it by its %s form, and keeps the form packed",
      (key, name) => {
        const request = toOrientationRequest(
          orientation({ copies: [{ key, lang: "pl", value: name }] }),
          languages,
        );

        expect(request.description.pl).toBe(name);
        expect(JSON.parse(request.generalName.pl ?? "")).toEqual({
          [key.slice(-1)]: name,
        });
      },
    );

    it("sends the empty text the app reads as none when it has no name at all", () => {
      const request = toOrientationRequest(
        orientation({ copies: [] }),
        languages,
      );

      expect(request.generalName).toEqual({ pl: "{}", en: "{}" });
      expect(request.description).toEqual({ pl: "{}", en: "{}" });
      expect(
        toQuizOrientation(
          orientationResponseSchema.parse({
            ...request,
            generalName: request.generalName.pl,
            description: request.description.pl,
          }),
          { isOfficialQuiz: false },
        ),
      ).toMatchObject({ name: undefined, description: undefined });
    });
  });

  describe("given a plain name in the default language and the forms of another", () => {
    const request = toOrientationRequest(
      orientation({
        copies: [
          { key: "name", lang: "pl", value: "Partia" },
          { key: "name.m", lang: "en", value: "Candidate" },
          { key: "name.f", lang: "en", value: "Woman candidate" },
        ],
      }),
      languages,
    );
    const read = (generalName?: string) =>
      toQuizOrientation(
        orientationResponseSchema.parse({ ...request, generalName }),
        { isOfficialQuiz: false },
      );

    it("reads back with the plain name there, and with the forms in their own language", () => {
      expect(read(request.generalName.pl)).toMatchObject({
        name: "Partia",
        nameForms: undefined,
      });
      expect(read(request.generalName.en).nameForms).toEqual({
        masculine: "Candidate",
        feminine: "Woman candidate",
      });
    });
  });

  describe("given a website that is not https", () => {
    it("sends no website", () => {
      expect(
        toOrientationRequest(
          orientation({
            config: [{ key: "website", value: "http://partia.example.com" }],
          }),
          languages,
        ),
      ).not.toHaveProperty("website");
    });
  });

  describe("given a feminine image only", () => {
    it("packs it with the name and sends no logo", () => {
      const request = toOrientationRequest(
        orientation({
          config: [{ key: "image.f", value: "https://cdn.example.com/f.png" }],
        }),
        languages,
      );

      expect(request).not.toHaveProperty("logoUrl");
      expect(JSON.parse(request.generalName.pl ?? "")).toEqual({
        name: "Partia",
        imageF: "https://cdn.example.com/f.png",
      });
    });
  });

  describe.each([
    ["organisation", "PARTY"],
    ["idea", "IDEOLOGY"],
    ["identity", "IDENTITY"],
    ["pole", "COMPASS"],
    ["character", "PERSON"],
    ["value", "VALUE"],
    ["style", "STYLE"],
    ["place", "PLACE"],
    ["other", "OTHER"],
  ])("given an orientation of the kind %s", (kind, type) => {
    it(`sends the type ${type} and a plain name`, () => {
      const request = toOrientationRequest(orientation({ kind }), languages);

      expect(request.type).toBe(type);
      expect(request.generalName.pl).toBe("Partia");
    });
  });

  describe("given an orientation of a kind the API has no type for", () => {
    it("sends it as OTHER", () => {
      expect(
        toOrientationRequest(orientation({ kind: "planet" }), languages).type,
      ).toBe("OTHER");
    });
  });

  describe("given addresses the API refuses", () => {
    it.each(["https://partia", "https://moja_partia.pl", "http://partia.pl"])(
      "leaves out %s",
      (value) => {
        const request = toOrientationRequest(
          orientation({
            config: [
              { key: "website", value },
              { key: "image", value },
            ],
          }),
          languages,
        );

        expect(request).not.toHaveProperty("website");
        expect(request).not.toHaveProperty("logoUrl");
      },
    );

    it("sends one with a space in its path the way browsers read it", () => {
      expect(
        toOrientationRequest(
          orientation({
            config: [
              { key: "website", value: "https://partia.pl/nasz program" },
            ],
          }),
          languages,
        ).website,
      ).toBe("https://partia.pl/nasz%20program");
    });
  });

  describe("given an orientation linked to itself", () => {
    it("sends only its links to others", () => {
      expect(
        toOrientationRequest(
          orientation({ linkedOrientationIds: [ID, LINKED_ID] }),
          languages,
        ).linkedOrientations,
      ).toEqual([LINKED_ID]);
    });
  });
});
