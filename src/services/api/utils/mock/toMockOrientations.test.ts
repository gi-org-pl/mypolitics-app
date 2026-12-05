import { describe, expect, it } from "vitest";

import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";

import {
  LEGACY_IDS,
  legacyEffects,
  legacyQuiz,
  MOCK_IDS,
} from "./legacyQuiz.fixtures";
import { toMockOrientations } from "./toMockOrientations";

const quiz = legacyQuizSchema.parse(legacyQuiz);
const effects = legacyEffectsSchema.parse(legacyEffects);

describe("toMockOrientations", () => {
  describe("given the orientations of a quiz and the parties of its effects", () => {
    it("is every one of them as the API sends it, in Polish, of the mock survey", () => {
      const orientations = toMockOrientations(quiz, effects, MOCK_IDS.survey);

      expect(orientations.map(({ id, type }) => [id, type])).toEqual([
        [MOCK_IDS.left, "IDEOLOGY"],
        [MOCK_IDS.right, "IDEOLOGY"],
        [MOCK_IDS.ecology, "IDEOLOGY"],
        [MOCK_IDS.party, "PARTY"],
      ]);
      expect(orientations[0]).toEqual({
        id: MOCK_IDS.left,
        type: "IDEOLOGY",
        generalName: "Lewica",
        description: "Opis: Lewica",
        color: "#f44336",
        logoUrl: `https://files.mypolitics.pl/icons/${LEGACY_IDS.left}.png`,
        avatar: null,
        explanation: null,
        linkedOrientations: [],
        surveyId: MOCK_IDS.survey,
      });
      expect(orientations[3]).toEqual({
        id: MOCK_IDS.party,
        type: "PARTY",
        generalName: "Partia Testowa",
        description: null,
        color: null,
        logoUrl: "https://files.mypolitics.pl/icons/partia.png",
        avatar: null,
        explanation: null,
        linkedOrientations: [],
        surveyId: MOCK_IDS.survey,
      });
    });
  });

  describe("given traits", () => {
    it("adds them as ideologies after the orientations", () => {
      const [trait] = toMockOrientations(
        {
          orientations: [],
          traits: [
            {
              id: "62adeb5e64851f0008e7abc2",
              name: { pl: "Test wykonywany ideowo" },
              color: "#54dd82",
              logoUrl: "https://files.mypolitics.pl/icons/cecha.png",
              description: { pl: null },
            },
          ],
        },
        { parties: null },
        MOCK_IDS.survey,
      );

      expect(trait).toEqual({
        id: "62adeb5e-6485-41f0-8008-e7abc2000000",
        type: "IDEOLOGY",
        generalName: "Test wykonywany ideowo",
        description: null,
        color: "#54dd82",
        logoUrl: "https://files.mypolitics.pl/icons/cecha.png",
        avatar: null,
        explanation: null,
        linkedOrientations: [],
        surveyId: MOCK_IDS.survey,
      });
    });
  });

  describe("given a trait with no colour or image", () => {
    it("has null for both", () => {
      expect(
        toMockOrientations(
          {
            orientations: [],
            traits: [{ id: "62adeb5e64851f0008e7abc2", logoUrl: "" }],
          },
          { parties: [] },
          MOCK_IDS.survey,
        )[0],
      ).toMatchObject({ color: null, logoUrl: null, generalName: null });
    });
  });

  describe("given an orientation of a type the API does not know", () => {
    it("is an ideology", () => {
      const [orientation] = toMockOrientations(
        legacyQuizSchema.parse({
          ...legacyQuiz,
          orientations: [{ ...legacyQuiz.orientations[0], type: "PERSON" }],
        }),
        { parties: [] },
        MOCK_IDS.survey,
      );

      expect(orientation.type).toBe("IDEOLOGY");
    });
  });

  describe("given links between orientations", () => {
    it("keeps each link to another orientation of the quiz once", () => {
      const orientations = toMockOrientations(
        legacyQuizSchema.parse({
          ...legacyQuiz,
          orientations: [
            {
              ...legacyQuiz.orientations[0],
              linkedOrientations: [
                LEGACY_IDS.right,
                LEGACY_IDS.right,
                LEGACY_IDS.left,
                "aaaaaaaaaaaaaaaaaaaaaaaa",
              ],
            },
            legacyQuiz.orientations[1],
          ],
        }),
        { parties: [] },
        MOCK_IDS.survey,
      );

      expect(orientations[0].linkedOrientations).toEqual([MOCK_IDS.right]);
    });
  });

  describe("given two records with one identifier", () => {
    it("keeps the first", () => {
      const orientations = toMockOrientations(
        quiz,
        { parties: [{ id: LEGACY_IDS.left, name: "Partia Lewicy" }] },
        MOCK_IDS.survey,
      );

      expect(orientations.filter(({ id }) => id === MOCK_IDS.left)).toEqual([
        expect.objectContaining({ type: "IDEOLOGY", generalName: "Lewica" }),
      ]);
    });
  });

  describe("given an orientation with nothing but its identifier", () => {
    it("has null for each of the rest", () => {
      expect(
        toMockOrientations(
          { orientations: [{ id: LEGACY_IDS.left, type: "IDEOLOGY" }] },
          { parties: [{ id: LEGACY_IDS.party, name: "  " }] },
          MOCK_IDS.survey,
        ),
      ).toEqual([
        {
          id: MOCK_IDS.left,
          type: "IDEOLOGY",
          generalName: null,
          description: null,
          color: null,
          logoUrl: null,
          avatar: null,
          explanation: null,
          linkedOrientations: [],
          surveyId: MOCK_IDS.survey,
        },
        expect.objectContaining({ id: MOCK_IDS.party, generalName: null }),
      ]);
    });
  });
});
