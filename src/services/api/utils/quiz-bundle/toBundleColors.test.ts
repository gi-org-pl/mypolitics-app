import { describe, expect, it } from "vitest";

import { ORIENTATION_PALETTE } from "@/constants/color";
import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import { bundleOrientationSchema } from "@/services/api/schemas/quizBundle";

import { legacyEffects, legacyQuiz } from "./legacyQuiz.fixtures";
import { toBundleColors } from "./toBundleColors";
import { toBundleOrientations } from "./toBundleOrientations";

const orientations = toBundleOrientations(
  legacyQuizSchema.parse(legacyQuiz),
  legacyEffectsSchema.parse(legacyEffects),
);

describe("toBundleColors", () => {
  describe("given colours by the type and the name of an orientation", () => {
    const withColors = toBundleColors(orientations, {
      PARTY: { "Partia Testowa": 22 },
    });

    it("writes each as the palette id of its orientation, and leaves the rest as they are", () => {
      expect(withColors.map(({ color }) => color)).toEqual([
        "#f44336",
        "#2196f3",
        "#4caf50",
        "22",
      ]);
      expect(withColors[0]).toBe(orientations[0]);
    });

    it("gives only bodies the API takes", () => {
      for (const orientation of withColors) {
        expect(bundleOrientationSchema.safeParse(orientation).success).toBe(
          true,
        );
      }
    });
  });

  describe("given a colour under the name of an orientation of another type", () => {
    it("throws", () => {
      expect(() =>
        toBundleColors(orientations, { PARTY: { Lewica: 1 } }),
      ).toThrow('No PARTY orientation named "Lewica"');
    });
  });

  describe.each([0, ORIENTATION_PALETTE.length + 1, 1.5])(
    "given %s, which is no palette id",
    (id) => {
      it("throws", () => {
        expect(() =>
          toBundleColors(orientations, { IDEOLOGY: { Lewica: id } }),
        ).toThrow(`The colour of "Lewica" is no palette id: ${id}`);
      });
    },
  );

  describe("given no colours", () => {
    it("leaves every orientation as it is", () => {
      expect(toBundleColors(orientations, { IDEOLOGY: undefined })).toEqual(
        orientations,
      );
    });
  });

  describe("given an orientation with no Polish name", () => {
    it("keeps its colour", () => {
      const english = { ...orientations[0], generalName: { en: "Left" } };

      expect(toBundleColors([english], { IDEOLOGY: {} })[0].color).toBe(
        "#f44336",
      );
    });
  });
});
