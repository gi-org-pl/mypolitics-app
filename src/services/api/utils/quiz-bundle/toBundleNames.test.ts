import { describe, expect, it } from "vitest";

import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import { bundleOrientationSchema } from "@/services/api/schemas/quizBundle";

import { legacyEffects, legacyQuiz } from "./legacyQuiz.fixtures";
import { toBundleNames } from "./toBundleNames";
import { toBundleOrientations } from "./toBundleOrientations";

const orientations = toBundleOrientations(
  legacyQuizSchema.parse(legacyQuiz),
  legacyEffectsSchema.parse(legacyEffects),
);

const namesOf = (given: ReturnType<typeof toBundleNames>) =>
  given.map(({ type, generalName }) => [type, generalName.pl]);

describe("toBundleNames", () => {
  describe("given new names by the type and the old name of an orientation", () => {
    const renamed = toBundleNames(orientations, {
      IDEOLOGY: { Lewica: "Lewica demokratyczna" },
    });

    it("writes each in Polish in place of the old name, and leaves the rest as they are", () => {
      expect(namesOf(renamed)).toEqual([
        ["IDEOLOGY", "Lewica demokratyczna"],
        ["IDEOLOGY", "Prawica"],
        ["IDEOLOGY", "Ekologia"],
        ["PARTY", "Partia Testowa"],
      ]);
      expect(renamed[1]).toBe(orientations[1]);
    });

    it("keeps everything else of a renamed orientation, its own description too", () => {
      expect(orientations[0].description.pl).not.toBe("Lewica");
      expect({ ...renamed[0], generalName: undefined }).toEqual({
        ...orientations[0],
        generalName: undefined,
      });
    });

    it("gives only bodies the API takes", () => {
      for (const orientation of renamed) {
        expect(bundleOrientationSchema.safeParse(orientation).success).toBe(
          true,
        );
      }
    });
  });

  describe("given a new name for an orientation described only by its old name", () => {
    it("describes it by the new name, so it still reads as no description", () => {
      const nameOnly = {
        ...orientations[0],
        description: { pl: "Lewica" },
      };
      const [renamed] = toBundleNames([nameOnly], {
        IDEOLOGY: { Lewica: "Lewica demokratyczna" },
      });

      expect([renamed.generalName.pl, renamed.description.pl]).toEqual([
        "Lewica demokratyczna",
        "Lewica demokratyczna",
      ]);
    });
  });

  describe("given a name under the name of an orientation of another type", () => {
    it("throws", () => {
      expect(() =>
        toBundleNames(orientations, { PARTY: { Lewica: "Lewica" } }),
      ).toThrow('No PARTY orientation named "Lewica"');
    });
  });

  describe("given an empty new name", () => {
    it("throws", () => {
      expect(() =>
        toBundleNames(orientations, { IDEOLOGY: { Lewica: " " } }),
      ).toThrow('The new name of "Lewica" is empty');
    });
  });

  describe("given no names", () => {
    it("leaves every orientation as it is", () => {
      expect(toBundleNames(orientations, { IDEOLOGY: undefined })).toEqual(
        orientations,
      );
    });
  });

  describe("given an orientation with no Polish name", () => {
    it("keeps its name", () => {
      const english = { ...orientations[0], generalName: { en: "Left" } };

      expect(toBundleNames([english], { IDEOLOGY: {} })[0]).toBe(english);
    });
  });
});
