import { describe, expect, it } from "vitest";

import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";

import { legacyEffects, legacyQuiz } from "./legacyQuiz.fixtures";
import { toBundleDescriptions } from "./toBundleDescriptions";
import { toBundleSurvey } from "./toBundleSurvey";

const survey = toBundleSurvey(
  legacyQuizSchema.parse(legacyQuiz),
  legacyEffectsSchema.parse(legacyEffects),
);

describe("toBundleDescriptions", () => {
  describe("given descriptions of the quiz and of an orientation", () => {
    const described = toBundleDescriptions(survey, {
      quiz: "Quiz o krajach testowych.",
      orientations: {
        PARTY: { "Partia Testowa": "Partia z danych testowych." },
      },
    });

    it("writes the quiz's own in Polish", () => {
      expect(described.description).toEqual({
        ...survey.description,
        pl: "Quiz o krajach testowych.",
      });
    });

    it("writes the orientation's in Polish, and leaves the others as they are", () => {
      expect(
        described.orientations.map(({ generalName, description }) => [
          generalName.pl,
          description.pl,
        ]),
      ).toContainEqual(["Partia Testowa", "Partia z danych testowych."]);
      expect(
        described.orientations.filter(
          ({ generalName }) => generalName.pl !== "Partia Testowa",
        ),
      ).toEqual(
        survey.orientations.filter(
          ({ generalName }) => generalName.pl !== "Partia Testowa",
        ),
      );
    });
  });

  describe("given no descriptions", () => {
    it("leaves the survey as it is", () => {
      expect(toBundleDescriptions(survey, {})).toEqual(survey);
    });
  });

  describe("given a description under the name of an orientation of another type", () => {
    it("throws", () => {
      expect(() =>
        toBundleDescriptions(survey, {
          orientations: { PARTY: { Lewica: "Opis." } },
        }),
      ).toThrow('No PARTY orientation named "Lewica"');
    });
  });

  describe("given an empty description", () => {
    it("throws", () => {
      expect(() =>
        toBundleDescriptions(survey, {
          orientations: { PARTY: { "Partia Testowa": " " } },
        }),
      ).toThrow('The description of "Partia Testowa" is empty');
      expect(() => toBundleDescriptions(survey, { quiz: "" })).toThrow(
        "The description of the quiz is empty",
      );
    });
  });
});
