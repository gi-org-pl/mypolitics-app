import { describe, expect, it } from "vitest";

import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import { bundleOrientationSchema } from "@/services/api/schemas/quizBundle";
import type { AvatarValue } from "@/types/avatar";

import { legacyEffects, legacyQuiz } from "./legacyQuiz.fixtures";
import { toBundleAvatars } from "./toBundleAvatars";
import { toBundleOrientations } from "./toBundleOrientations";

const orientations = toBundleOrientations(
  legacyQuizSchema.parse(legacyQuiz),
  legacyEffectsSchema.parse(legacyEffects),
);

const symbol = (name: string): AvatarValue => ({
  kind: "drawing",
  config: { style: "05", symbol: name, preset: "m", parts: {}, colors: {} },
});

const avatarsOf = (given: ReturnType<typeof toBundleAvatars>) =>
  given.map(({ generalName, avatar }) => [generalName.pl, avatar]);

describe("toBundleAvatars", () => {
  describe("given avatars by the type and the name of an orientation", () => {
    const withAvatars = toBundleAvatars(orientations, {
      IDEOLOGY: { Ekologia: symbol("leaf") },
      PARTY: { "Partia Testowa": { kind: "emoji", emoji: "🎤" } },
    });

    it("writes each as the avatar string of its orientation, and leaves the rest as they are", () => {
      expect(avatarsOf(withAvatars)).toEqual([
        ["Lewica", undefined],
        ["Prawica", undefined],
        ["Ekologia", "1;3;1:177"],
        ["Partia Testowa", "1;1;1:1f3a4"],
      ]);
      expect(withAvatars[0]).toBe(orientations[0]);
    });

    it("gives only bodies the API takes", () => {
      for (const orientation of withAvatars) {
        expect(bundleOrientationSchema.safeParse(orientation).success).toBe(
          true,
        );
      }
    });
  });

  describe("given an avatar under the name of an orientation of another type", () => {
    it("throws", () => {
      expect(() =>
        toBundleAvatars(orientations, { PARTY: { Lewica: symbol("rose") } }),
      ).toThrow('No PARTY orientation named "Lewica"');
    });
  });

  describe("given an avatar that cannot be written", () => {
    it("throws", () => {
      expect(() =>
        toBundleAvatars(orientations, {
          IDEOLOGY: { Lewica: { kind: "emoji", emoji: "" } },
        }),
      ).toThrow('The avatar of "Lewica" cannot be written');
    });
  });

  describe("given no avatars", () => {
    it("leaves every orientation as it is", () => {
      expect(toBundleAvatars(orientations, { IDEOLOGY: undefined })).toEqual(
        orientations,
      );
    });
  });

  describe("given an orientation with no Polish name", () => {
    it("gives it no avatar", () => {
      const english = { ...orientations[0], generalName: { en: "Left" } };

      expect(
        toBundleAvatars([english], { IDEOLOGY: {} })[0],
      ).not.toHaveProperty("avatar");
    });
  });
});
