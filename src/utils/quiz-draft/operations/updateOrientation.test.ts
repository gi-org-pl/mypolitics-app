import { describe, expect, it } from "vitest";

import type { OrientationFormValues } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { readAvatarConfig } from "@/utils/avatar/config/readAvatarConfig";
import {
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { updateOrientation } from "./updateOrientation";

const valuesOfA: OrientationFormValues = {
  name: "Miasto pieszych",
  kind: "idea",
  color: "#4E8EAC",
  description: "",
  fullDescription: "",
  website: "",
  avatar: readAvatarConfig([], ""),
};

const orientationOf = (draft: QuizDraft, id = ORIENTATION_A) =>
  draft.orientations.find((item) => item.id === id);

describe("updateOrientation()", () => {
  describe("given the values the form read", () => {
    it("leaves the draft as it was", () => {
      const draft = createTestDraft();

      expect(updateOrientation(draft, ORIENTATION_A, valuesOfA, "pl")).toBe(
        draft,
      );
    });
  });

  describe("given an id the draft does not have", () => {
    it("leaves the draft as it was", () => {
      const draft = createTestDraft();

      expect(updateOrientation(draft, "missing", valuesOfA, "pl")).toBe(draft);
    });
  });

  describe("given every field changed", () => {
    it("writes the texts, kind, colour and website", () => {
      const next = updateOrientation(
        createTestDraft(),
        ORIENTATION_A,
        {
          name: "Rowerzysta",
          kind: "identity",
          color: 20,
          description: "Jeździ rowerem",
          fullDescription: "Codziennie",
          website: " https://example.org ",
          avatar: readAvatarConfig([], ""),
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
      const draft = createTestDraft();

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
        createTestDraft(),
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
  describe("given a changed avatar", () => {
    it("writes the avatar keys", () => {
      const next = updateOrientation(
        createTestDraft(),
        ORIENTATION_A,
        {
          ...valuesOfA,
          avatar: { ...valuesOfA.avatar, style: "01", symbol: "bicycle" },
        },
        "pl",
      );

      expect(orientationOf(next)?.config).toContainEqual({
        key: "avatar.style",
        value: "01",
      });
      expect(orientationOf(next)?.config).toContainEqual({
        key: "avatar.symbol",
        value: "bicycle",
      });
    });
  });

  describe("given an orientation drawn with an emoji and an avatar left as it opened", () => {
    it("keeps the emoji", () => {
      const draft = createTestDraft();
      const withEmoji: QuizDraft = {
        ...draft,
        orientations: draft.orientations.map((item) =>
          item.id === ORIENTATION_A
            ? {
                ...item,
                config: [...item.config, { key: "avatar.emoji", value: "🚲" }],
              }
            : item,
        ),
      };

      expect(
        orientationOf(
          updateOrientation(withEmoji, ORIENTATION_A, valuesOfA, "pl"),
        )?.config,
      ).toContainEqual({ key: "avatar.emoji", value: "🚲" });
    });
  });
});
