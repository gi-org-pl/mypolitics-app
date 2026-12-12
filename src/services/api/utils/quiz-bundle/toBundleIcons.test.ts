import { describe, expect, it } from "vitest";

import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import { bundleOrientationSchema } from "@/services/api/schemas/quizBundle";

import { legacyEffects, legacyQuiz } from "./legacyQuiz.fixtures";
import { toBundleIcons } from "./toBundleIcons";
import { toBundleOrientations } from "./toBundleOrientations";

const orientations = toBundleOrientations(
  legacyQuizSchema.parse(legacyQuiz),
  legacyEffectsSchema.parse(legacyEffects),
);

const imagesOf = (given: ReturnType<typeof toBundleIcons>) =>
  given.map(({ generalName, logoUrl }) => [generalName.pl, logoUrl]);

describe("toBundleIcons", () => {
  describe("given icons by the type and the name of an orientation", () => {
    const withIcons = toBundleIcons(orientations, {
      IDEOLOGY: { Ekologia: "fa-leaf", Lewica: "mp-rose" },
    });

    it("writes the id of each as the image of its orientation, and leaves the rest as they are", () => {
      expect(imagesOf(withIcons)).toEqual([
        ["Lewica", "mp-rose"],
        ["Prawica", orientations[1].logoUrl],
        ["Ekologia", "fa-leaf"],
        ["Partia Testowa", "https://files.mypolitics.pl/icons/partia.png"],
      ]);
      expect(withIcons[1]).toBe(orientations[1]);
    });

    it("gives only bodies the API takes", () => {
      for (const orientation of withIcons) {
        expect(bundleOrientationSchema.safeParse(orientation).success).toBe(
          true,
        );
      }
    });
  });

  describe("given an icon under the name of an orientation of another type", () => {
    it("throws", () => {
      expect(() =>
        toBundleIcons(orientations, { PARTY: { Lewica: "fa-leaf" } }),
      ).toThrow('No PARTY orientation named "Lewica"');
    });
  });

  describe("given an icon that is not in the set", () => {
    it("throws", () => {
      expect(() =>
        toBundleIcons(orientations, {
          IDEOLOGY: { Lewica: "fa-unknown" as OrientationIconId },
        }),
      ).toThrow('The icon of "Lewica" is not in the set');
    });
  });

  describe("given no icons", () => {
    it("leaves every orientation as it is", () => {
      expect(toBundleIcons(orientations, { IDEOLOGY: undefined })).toEqual(
        orientations,
      );
    });
  });

  describe("given an orientation with no Polish name", () => {
    it("gives it no icon", () => {
      const english = { ...orientations[0], generalName: { en: "Left" } };

      expect(toBundleIcons([english], { IDEOLOGY: {} })[0]).toBe(english);
    });
  });
});
