import { describe, expect, it } from "vitest";

import {
  LEGACY_IDS,
  legacyEffects,
  legacyQuiz,
} from "@/services/api/utils/quiz-bundle/legacyQuiz.fixtures";

import {
  legacyEffectsSchema,
  legacyIdSchema,
  legacyOrientationSchema,
  legacyQuestionSchema,
  legacyQuizSchema,
  legacyTextSchema,
} from "./legacyQuiz";

describe("the schemas of a quiz of the old site", () => {
  describe("legacyIdSchema", () => {
    it("accepts a Mongo identifier and a UUID v4, in either case", () => {
      for (const id of [
        "606d83eb9e9c380006447f27",
        "606D83EB9E9C380006447F27",
        "8fb2fc66-4c93-4bbb-9ff1-d5a8b4a7b743",
      ]) {
        expect(legacyIdSchema.safeParse(id).success).toBe(true);
      }
    });

    it("refuses anything else", () => {
      for (const id of [
        "",
        "606d83eb9e9c380006447f2",
        "606d83eb9e9c380006447f2z",
        "8fb2fc66-4c93-1bbb-9ff1-d5a8b4a7b743",
      ]) {
        expect(legacyIdSchema.safeParse(id).success).toBe(false);
      }
    });
  });

  describe("legacyTextSchema", () => {
    it("accepts a text in the languages of the old site, a plain text and no text", () => {
      for (const text of [
        { pl: "Lewica", en: null, fr: null },
        { pl: null },
        "Lewica",
        null,
        undefined,
      ]) {
        expect(legacyTextSchema.safeParse(text).success).toBe(true);
      }
    });

    it("refuses a text whose Polish is not a text", () => {
      expect(legacyTextSchema.safeParse({ pl: 1 }).success).toBe(false);
    });
  });

  describe("legacyOrientationSchema", () => {
    it("reads a type the API does not know as an ideology", () => {
      expect(
        legacyOrientationSchema.parse({
          ...legacyQuiz.orientations[0],
          type: "PERSON",
        }).type,
      ).toBe("IDEOLOGY");
      expect(
        legacyOrientationSchema.parse({
          ...legacyQuiz.orientations[0],
          type: "PARTY",
        }).type,
      ).toBe("PARTY");
    });
  });

  describe("legacyQuestionSchema", () => {
    it("refuses a type of answers the old site did not have", () => {
      expect(
        legacyQuestionSchema.safeParse({
          ...legacyQuiz.questions[0],
          answerType: "SLIDER",
        }).success,
      ).toBe(false);
    });
  });

  describe("legacyQuizSchema", () => {
    it("accepts a quiz as quiz-conversion-bot exports it", () => {
      expect(legacyQuizSchema.safeParse(legacyQuiz).success).toBe(true);
    });

    it("refuses a quiz that is not written in Polish", () => {
      expect(
        legacyQuizSchema.safeParse({
          ...legacyQuiz,
          supportedLanguages: ["ENGLISH"],
        }).success,
      ).toBe(false);
    });

    it("refuses an axis with more than one orientation on a side", () => {
      expect(
        legacyQuizSchema.safeParse({
          ...legacyQuiz,
          axes: [
            {
              ...legacyQuiz.axes[0],
              positiveOrientations: [LEGACY_IDS.left, LEGACY_IDS.ecology],
            },
          ],
        }).success,
      ).toBe(false);
    });

    it("accepts a quiz with no traits, categories or axes", () => {
      expect(
        legacyQuizSchema.safeParse({
          ...legacyQuiz,
          traits: null,
          categories: undefined,
          axes: null,
        }).success,
      ).toBe(true);
    });
  });

  describe("legacyEffectsSchema", () => {
    it("accepts the effects as read from the old GraphQL API", () => {
      expect(legacyEffectsSchema.safeParse(legacyEffects).success).toBe(true);
    });

    it("accepts what each of the author's own answers feeds", () => {
      expect(
        legacyEffectsSchema.parse({
          questions: [
            {
              id: LEGACY_IDS.firstQuestion,
              effects: {
                type: "CUSTOM_ONLY",
                agree: {},
                disagree: {},
                custom: [
                  {
                    text: { pl: "Tak" },
                    weight: 1,
                    ideologies: [],
                    parties: [{ id: LEGACY_IDS.party }],
                  },
                ],
              },
            },
          ],
        }).questions[0].effects.custom,
      ).toEqual([{ ideologies: [], parties: [{ id: LEGACY_IDS.party }] }]);
    });

    it("accepts a side with no list, and effects with no parties", () => {
      expect(
        legacyEffectsSchema.safeParse({
          questions: [
            {
              id: LEGACY_IDS.firstQuestion,
              effects: { agree: {}, disagree: { ideologies: null } },
            },
          ],
        }).success,
      ).toBe(true);
    });

    it("refuses effects with a side missing, or no list of questions", () => {
      expect(
        legacyEffectsSchema.safeParse({
          questions: [{ id: LEGACY_IDS.firstQuestion, effects: { agree: {} } }],
        }).success,
      ).toBe(false);
      expect(legacyEffectsSchema.safeParse({ parties: [] }).success).toBe(
        false,
      );
    });
  });
});
