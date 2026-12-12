import { describe, expect, it } from "vitest";

import { MOCK_DEFAULT_COLOR } from "@/constants/quiz-mocks";
import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import { bundleOrientationSchema } from "@/services/api/schemas/quizBundle";

import {
  LEGACY_IDS,
  legacyEffects,
  legacyQuiz,
  MOCK_IDS,
} from "./legacyQuiz.fixtures";
import { toBundleOrientations } from "./toBundleOrientations";

const quiz = legacyQuizSchema.parse(legacyQuiz);
const effects = legacyEffectsSchema.parse(legacyEffects);

describe("toBundleOrientations", () => {
  describe("given the orientations of a quiz and the parties of its effects", () => {
    const orientations = toBundleOrientations(quiz, effects);

    it("is every one of them as the API takes it, in Polish", () => {
      expect(orientations.map(({ id, type }) => [id, type])).toEqual([
        [MOCK_IDS.left, "IDEOLOGY"],
        [MOCK_IDS.right, "IDEOLOGY"],
        [MOCK_IDS.ecology, "IDEOLOGY"],
        [MOCK_IDS.party, "PARTY"],
      ]);
      expect(orientations[0]).toEqual({
        id: MOCK_IDS.left,
        type: "IDEOLOGY",
        generalName: { pl: "Lewica" },
        description: { pl: "Opis: Lewica" },
        color: "#f44336",
        logoUrl: `https://files.mypolitics.pl/icons/${LEGACY_IDS.left}.png`,
        explanation: null,
        linkedOrientations: [],
      });
    });

    it("describes a party by its name, and gives it the default colour", () => {
      expect(orientations[3]).toEqual({
        id: MOCK_IDS.party,
        type: "PARTY",
        generalName: { pl: "Partia Testowa" },
        description: { pl: "Partia Testowa" },
        color: MOCK_DEFAULT_COLOR,
        logoUrl: "https://files.mypolitics.pl/icons/partia.png",
        explanation: null,
        linkedOrientations: [],
      });
    });

    it("gives only bodies the API takes", () => {
      for (const orientation of orientations) {
        expect(bundleOrientationSchema.safeParse(orientation).success).toBe(
          true,
        );
      }
    });
  });

  describe("given traits", () => {
    it("adds them as ideologies after the orientations", () => {
      const [trait] = toBundleOrientations(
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
      );

      expect(trait).toEqual({
        id: "62adeb5e-6485-41f0-8008-e7abc2000000",
        type: "IDEOLOGY",
        generalName: { pl: "Test wykonywany ideowo" },
        description: { pl: "Test wykonywany ideowo" },
        color: "#54dd82",
        logoUrl: "https://files.mypolitics.pl/icons/cecha.png",
        explanation: null,
        linkedOrientations: [],
      });
    });
  });

  describe("given a trait with no colour or image", () => {
    it("has the default colour and no image", () => {
      expect(
        toBundleOrientations(
          {
            orientations: [],
            traits: [
              {
                id: "62adeb5e64851f0008e7abc2",
                name: "Cecha",
                color: " ",
                logoUrl: "",
              },
            ],
          },
          { parties: [] },
        )[0],
      ).toMatchObject({ color: MOCK_DEFAULT_COLOR, logoUrl: null });
    });
  });

  describe("given an orientation with an explanation", () => {
    it("keeps it", () => {
      expect(
        toBundleOrientations(
          {
            orientations: [
              {
                ...quiz.orientations[0],
                explanation: { pl: "Dlaczego?" },
              },
            ],
          },
          { parties: [] },
        )[0].explanation,
      ).toEqual({ pl: "Dlaczego?" });
    });
  });

  describe("given an orientation of a type the API does not know", () => {
    it("is an ideology", () => {
      const [orientation] = toBundleOrientations(
        legacyQuizSchema.parse({
          ...legacyQuiz,
          orientations: [{ ...legacyQuiz.orientations[0], type: "PERSON" }],
        }),
        { parties: [] },
      );

      expect(orientation.type).toBe("IDEOLOGY");
    });
  });

  describe("given links between orientations", () => {
    it("keeps each link to another orientation of the quiz once", () => {
      const orientations = toBundleOrientations(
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
      );

      expect(orientations[0].linkedOrientations).toEqual([MOCK_IDS.right]);
    });
  });

  describe("given two records with one identifier", () => {
    it("keeps the first", () => {
      const orientations = toBundleOrientations(quiz, {
        parties: [{ id: LEGACY_IDS.left, name: "Partia Lewicy" }],
      });

      expect(orientations.filter(({ id }) => id === MOCK_IDS.left)).toEqual([
        expect.objectContaining({
          type: "IDEOLOGY",
          generalName: { pl: "Lewica" },
        }),
      ]);
    });
  });

  describe("given an orientation with no Polish name", () => {
    it("leaves it out", () => {
      expect(
        toBundleOrientations(
          { orientations: [{ id: LEGACY_IDS.left, type: "IDEOLOGY" }] },
          { parties: [{ id: LEGACY_IDS.party, name: "  " }] },
        ),
      ).toEqual([]);
    });
  });
  describe("given an image in an image store of the quizzes, and one of another site", () => {
    it("writes the first on the app's own image host and keeps the second", () => {
      const [stored, foreign] = toBundleOrientations(
        {
          orientations: [],
          traits: [
            {
              id: "62adeb5e64851f0008e7abc2",
              name: "Cecha",
              logoUrl:
                "https://orlow.fra1.cdn.digitaloceanspaces.com/mypolitics2/public-cecha.png",
            },
            {
              id: "62adeb5e64851f0008e7abc3",
              name: "Druga cecha",
              logoUrl: "https://example.com/cecha.png",
            },
          ],
        },
        { parties: [] },
      );

      expect(stored.logoUrl).toBe(
        "https://files.mypolitics.pl/mypolitics2/public-cecha.png",
      );
      expect(foreign.logoUrl).toBe("https://example.com/cecha.png");
    });
  });
});
