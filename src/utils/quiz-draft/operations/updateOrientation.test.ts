import { describe, expect, it } from "vitest";

import type { OrientationFormValues } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { toOrientationFormValues } from "@/utils/quiz-draft/toOrientationFormValues";

import { updateOrientation } from "./updateOrientation";

// The test draft with orientation A given these keys besides its own - by
// default the icon it is drawn with.
const draftWith = (
  config: QuizDraft["orientations"][number]["config"] = [
    { key: "icon", value: "fa-bicycle" },
  ],
): QuizDraft => {
  const draft = createTestDraft();

  return {
    ...draft,
    orientations: draft.orientations.map((item) =>
      item.id === ORIENTATION_A
        ? { ...item, config: [...item.config, ...config] }
        : item,
    ),
  };
};

const valuesOf = (draft: QuizDraft): OrientationFormValues => {
  const orientation = draft.orientations.find(
    (item) => item.id === ORIENTATION_A,
  );

  if (!orientation) throw new Error("No orientation A");

  return toOrientationFormValues(orientation, "pl");
};

const valuesOfA = valuesOf(draftWith());

const orientationOf = (draft: QuizDraft, id = ORIENTATION_A) =>
  draft.orientations.find((item) => item.id === id);

describe("updateOrientation()", () => {
  describe("given the values the form read", () => {
    it("leaves the draft as it was", () => {
      const draft = draftWith();

      expect(updateOrientation(draft, ORIENTATION_A, valuesOfA, "pl")).toBe(
        draft,
      );
    });
  });

  describe("given an id the draft does not have", () => {
    it("leaves the draft as it was", () => {
      const draft = draftWith();

      expect(updateOrientation(draft, "missing", valuesOfA, "pl")).toBe(draft);
    });
  });

  describe("given every field changed", () => {
    it("writes the texts, kind, colour and website", () => {
      const next = updateOrientation(
        draftWith(),
        ORIENTATION_A,
        {
          name: "Rowerzysta",
          kind: "identity",
          color: 20,
          description: "Jeździ rowerem",
          fullDescription: "Codziennie",
          website: " https://example.org ",
          look: "icon",
          avatar: valuesOfA.avatar,
          icon: "fa-bicycle",
          party: "",
        },
        "pl",
      );
      const orientation = orientationOf(next);

      expect(orientation?.kind).toBe("identity");
      expect(orientation?.copies).toEqual(
        expect.arrayContaining([
          { key: "name", lang: "pl", value: "Rowerzysta" },
          { key: "description", lang: "pl", value: "Jeździ rowerem" },
          { key: "fullDescription", lang: "pl", value: "Codziennie" },
        ]),
      );
      expect(orientation?.config).toEqual(
        expect.arrayContaining([
          { key: "color", value: 20 },
          { key: "website", value: "https://example.org" },
        ]),
      );
      expect(orientationOf(next, ORIENTATION_B)).toEqual(
        orientationOf(createTestDraft(), ORIENTATION_B),
      );
    });
  });

  describe("given keys the form does not show", () => {
    const withHidden = (): QuizDraft => {
      const draft = draftWith();

      return {
        ...draft,
        orientations: draft.orientations.map((item) =>
          item.id === ORIENTATION_A
            ? {
                ...item,
                config: [...item.config, { key: "hidden", value: true }],
                copies: [
                  ...item.copies,
                  { key: "slogan", lang: "pl", value: "Hasło" },
                  { key: "name.m", lang: "pl", value: "Pieszy" },
                  { key: "name.f", lang: "pl", value: "Piesza" },
                  { key: "name.m", lang: "en", value: "Pedestrian" },
                ],
              }
            : item,
        ),
      };
    };

    it("keeps them, and the gendered forms, when the name stays", () => {
      const next = updateOrientation(
        withHidden(),
        ORIENTATION_A,
        { ...valuesOfA, description: "Nowy opis" },
        "pl",
      );

      expect(orientationOf(next)?.copies).toEqual(
        expect.arrayContaining([
          { key: "slogan", lang: "pl", value: "Hasło" },
          { key: "name.m", lang: "pl", value: "Pieszy" },
          { key: "name.f", lang: "pl", value: "Piesza" },
        ]),
      );
      expect(orientationOf(next)?.config).toContainEqual({
        key: "hidden",
        value: true,
      });
    });

    it("removes the gendered forms of the language when the name changes", () => {
      const next = updateOrientation(
        withHidden(),
        ORIENTATION_A,
        { ...valuesOfA, name: "Piechur" },
        "pl",
      );
      const keys = orientationOf(next)?.copies.map(
        ({ key, lang }) => `${key}:${lang}`,
      );

      expect(keys).not.toContain("name.m:pl");
      expect(keys).not.toContain("name.f:pl");
      expect(keys).toContain("name.m:en");
      expect(keys).toContain("slogan:pl");
    });
  });

  describe("given the website cleared", () => {
    it("removes the website", () => {
      const draft = updateOrientation(
        draftWith(),
        ORIENTATION_A,
        { ...valuesOfA, website: "https://example.org" },
        "pl",
      );
      const next = updateOrientation(draft, ORIENTATION_A, valuesOfA, "pl");

      expect(
        orientationOf(next)?.config.some(({ key }) => key === "website"),
      ).toBe(false);
    });
  });
  describe("given the avatar chosen in place of the icon", () => {
    it("writes the avatar keys and drops the icon", () => {
      const next = updateOrientation(
        draftWith(),
        ORIENTATION_A,
        {
          ...valuesOfA,
          look: "avatar",
          avatar: { ...valuesOfA.avatar, style: "01", symbol: "bicycle" },
        },
        "pl",
      );
      const config = orientationOf(next)?.config;

      expect(config).toContainEqual({ key: "avatar.style", value: "01" });
      expect(config).toContainEqual({ key: "avatar.symbol", value: "bicycle" });
      expect(config?.some(({ key }) => key === "icon")).toBe(false);
    });
  });

  describe("given another icon chosen", () => {
    it("writes it", () => {
      const next = updateOrientation(
        draftWith(),
        ORIENTATION_A,
        { ...valuesOfA, icon: "fa-dove", party: "" },
        "pl",
      );

      expect(orientationOf(next)?.config).toContainEqual({
        key: "icon",
        value: "fa-dove",
      });
    });
  });

  describe("given an orientation drawn with nothing, saved with its icon following the name", () => {
    it("writes the best match for the name, so the app draws what the form showed", () => {
      const draft = draftWith([]);
      const next = updateOrientation(
        draft,
        ORIENTATION_A,
        { ...valuesOf(draft), name: "Rowerzysta" },
        "pl",
      );

      expect(orientationOf(next)?.config).toContainEqual({
        key: "icon",
        value: "fa-bicycle",
      });
    });
  });

  describe("given an emblem the editor drew before it offered icons", () => {
    it("writes the icon of its symbol in place of the avatar keys", () => {
      const draft = draftWith([
        { key: "avatar.style", value: "05" },
        { key: "avatar.symbol", value: "coin" },
      ]);
      const next = updateOrientation(
        draft,
        ORIENTATION_A,
        valuesOf(draft),
        "pl",
      );
      const config = orientationOf(next)?.config;

      expect(config).toContainEqual({ key: "icon", value: "fa-coins" });
      expect(config?.some(({ key }) => key.startsWith("avatar."))).toBe(false);
    });
  });

  describe("given an orientation drawn with an image and its own look left as it opened", () => {
    it("writes nothing", () => {
      const draft = draftWith([
        { key: "image", value: "https://example.org/logo.png" },
      ]);

      expect(
        updateOrientation(draft, ORIENTATION_A, valuesOf(draft), "pl"),
      ).toBe(draft);
    });
  });

  describe("given an icon chosen in place of the image", () => {
    it("writes the icon and keeps the image behind it", () => {
      const draft = draftWith([
        { key: "image", value: "https://example.org/logo.png" },
      ]);
      const next = updateOrientation(
        draft,
        ORIENTATION_A,
        { ...valuesOf(draft), look: "icon", icon: "fa-dove", party: "" },
        "pl",
      );

      expect(orientationOf(next)?.config).toEqual(
        expect.arrayContaining([
          { key: "icon", value: "fa-dove" },
          { key: "image", value: "https://example.org/logo.png" },
        ]),
      );
    });
  });

  describe("given an orientation drawn with an emoji and its own look left as it opened", () => {
    it("keeps the emoji", () => {
      const draft = draftWith([{ key: "avatar.emoji", value: "🚲" }]);

      expect(
        orientationOf(
          updateOrientation(draft, ORIENTATION_A, valuesOf(draft), "pl"),
        )?.config,
      ).toContainEqual({ key: "avatar.emoji", value: "🚲" });
    });
  });
});
