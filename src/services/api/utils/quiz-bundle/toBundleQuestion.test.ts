import { describe, expect, it } from "vitest";

import { SURVEY_SCALE_ANSWER_KINDS } from "@/constants/survey";
import {
  type LegacyQuestion,
  legacyEffectsSchema,
  legacyQuestionSchema,
} from "@/services/api/schemas/legacyQuiz";
import { bundleQuestionSchema } from "@/services/api/schemas/quizBundle";

import {
  LEGACY_IDS,
  legacyEffects,
  legacyQuiz,
  MOCK_IDS,
} from "./legacyQuiz.fixtures";
import { toBundleQuestion } from "./toBundleQuestion";

const question = legacyQuestionSchema.parse(legacyQuiz.questions[0]);
const { effects } = legacyEffectsSchema.parse(legacyEffects).questions[0];
const quiz = {
  effects,
  categoryIds: new Set([MOCK_IDS.category]),
  orientationIds: new Set([
    MOCK_IDS.left,
    MOCK_IDS.right,
    MOCK_IDS.ecology,
    MOCK_IDS.party,
  ]),
};

const customAnswers: LegacyQuestion["possibleAnswers"] = [
  { text: { pl: "Ideowo" }, weight: 3, orientationIds: [LEGACY_IDS.left] },
  { text: { pl: null }, weight: 3, orientationIds: null },
  { text: { pl: "Pomiń" }, weight: null, orientationIds: null },
];

describe("toBundleQuestion", () => {
  describe("given a question on the scale with agreeing and disagreeing effects", () => {
    it("is an AGREE_OR_DISAGREE question in its category, as the API takes it", () => {
      const bundleQuestion = toBundleQuestion(question, quiz);

      expect(bundleQuestion).toMatchObject({
        id: MOCK_IDS.firstQuestion,
        categoryId: MOCK_IDS.category,
        text: { pl: "Podatki powinny być wyższe." },
        explanation: null,
        answerType: "AGREE_OR_DISAGREE",
      });
      expect(bundleQuestionSchema.safeParse(bundleQuestion).success).toBe(true);
    });

    it("has the four steps of the scale, each feeding its side with its weight, none with an identifier", () => {
      expect(toBundleQuestion(question, quiz)?.possibleAnswers).toEqual([
        {
          text: { pl: "Zdecydowanie za" },
          weight: 2,
          orientationIds: [MOCK_IDS.left, MOCK_IDS.party],
        },
        {
          text: { pl: "Częściowo za" },
          weight: 1,
          orientationIds: [MOCK_IDS.left, MOCK_IDS.party],
        },
        {
          text: { pl: "Częściowo przeciw" },
          weight: 1,
          orientationIds: [MOCK_IDS.right],
        },
        {
          text: { pl: "Zdecydowanie przeciw" },
          weight: 2,
          orientationIds: [MOCK_IDS.right],
        },
      ]);
    });

    it("words the steps so that the app reads each as its step", () => {
      expect(
        toBundleQuestion(question, quiz)?.possibleAnswers.map(({ text }) =>
          SURVEY_SCALE_ANSWER_KINDS.get(String(text.pl).toLowerCase()),
        ),
      ).toEqual(["strongly-agree", "agree", "disagree", "strongly-disagree"]);
    });

    it("drops an orientation the quiz does not have, and names each once", () => {
      const answers = toBundleQuestion(question, {
        ...quiz,
        effects: {
          agree: {
            ideologies: [
              { id: LEGACY_IDS.left },
              { id: LEGACY_IDS.left },
              { id: "aaaaaaaaaaaaaaaaaaaaaaaa" },
            ],
          },
          disagree: {},
        },
      })?.possibleAnswers;

      expect(answers?.map(({ orientationIds }) => orientationIds)).toEqual([
        [MOCK_IDS.left],
        [MOCK_IDS.left],
        [],
        [],
      ]);
    });
  });

  describe("given a question on the scale with no effects", () => {
    it("still has the four steps, feeding nothing", () => {
      const answers = toBundleQuestion(question, {
        ...quiz,
        effects: undefined,
      })?.possibleAnswers;

      expect(answers).toHaveLength(4);
      expect(
        answers?.every(({ orientationIds }) => orientationIds.length === 0),
      ).toBe(true);
    });
  });

  describe("given a question with the author's own answers only", () => {
    it("is ONE_OF_MANY with each answer that has a text, with its weight", () => {
      expect(
        toBundleQuestion(
          {
            ...question,
            answerType: "CUSTOM_ONLY",
            possibleAnswers: customAnswers,
          },
          quiz,
        ),
      ).toMatchObject({
        answerType: "ONE_OF_MANY",
        possibleAnswers: [
          {
            text: { pl: "Ideowo" },
            weight: 3,
            orientationIds: [MOCK_IDS.left],
          },
          { text: { pl: "Pomiń" }, weight: 1, orientationIds: [] },
        ],
      });
    });

    it("feeds with each answer what the effects give for it, by its place", () => {
      expect(
        toBundleQuestion(
          {
            ...question,
            answerType: "CUSTOM_ONLY",
            possibleAnswers: [
              { text: { pl: "Tak" }, weight: 1 },
              { text: { pl: "Nie" }, weight: 1 },
            ],
          },
          {
            ...quiz,
            effects: {
              agree: {},
              disagree: {},
              custom: [
                { ideologies: [{ id: LEGACY_IDS.ecology }], parties: [] },
                { parties: [{ id: LEGACY_IDS.party }] },
              ],
            },
          },
        )?.possibleAnswers.map(({ orientationIds }) => orientationIds),
      ).toEqual([[MOCK_IDS.ecology], [MOCK_IDS.party]]);
    });

    it("weighs an answer the old site weighed at nothing as 1, feeding nothing", () => {
      expect(
        toBundleQuestion(
          {
            ...question,
            answerType: "CUSTOM_ONLY",
            possibleAnswers: [
              {
                text: { pl: "Obojętnie" },
                weight: 0,
                orientationIds: [LEGACY_IDS.left],
              },
            ],
          },
          quiz,
        )?.possibleAnswers,
      ).toEqual([{ text: { pl: "Obojętnie" }, weight: 1, orientationIds: [] }]);
    });
  });

  describe("given a question with both the scale and the author's own answers", () => {
    it("is ONE_OF_MANY with the steps of the scale first", () => {
      const bundleQuestion = toBundleQuestion(
        { ...question, answerType: "ALL", possibleAnswers: customAnswers },
        quiz,
      );

      expect(bundleQuestion?.answerType).toBe("ONE_OF_MANY");
      expect(
        bundleQuestion?.possibleAnswers.map(({ text }) => text.pl),
      ).toEqual([
        "Zdecydowanie za",
        "Częściowo za",
        "Częściowo przeciw",
        "Zdecydowanie przeciw",
        "Ideowo",
        "Pomiń",
      ]);
    });
  });

  describe("given a question on the scale with answers of the author", () => {
    it("leaves them out: only the scale is asked", () => {
      expect(
        toBundleQuestion({ ...question, possibleAnswers: customAnswers }, quiz)
          ?.possibleAnswers,
      ).toHaveLength(4);
    });
  });

  describe("given a question in a category the quiz does not have, or in none", () => {
    it("has no category", () => {
      expect(
        toBundleQuestion({ ...question, categoryId: "" }, quiz)?.categoryId,
      ).toBeNull();
      expect(
        toBundleQuestion(
          { ...question, categoryId: "aaaaaaaaaaaaaaaaaaaaaaaa" },
          quiz,
        )?.categoryId,
      ).toBeNull();
    });
  });

  describe("given a question that cannot be asked", () => {
    it("is left out when it has no Polish text", () => {
      expect(
        toBundleQuestion({ ...question, text: { pl: null } }, quiz),
      ).toBeUndefined();
    });

    it("is left out when no answer is left", () => {
      expect(
        toBundleQuestion(
          { ...question, answerType: "CUSTOM_ONLY", possibleAnswers: null },
          quiz,
        ),
      ).toBeUndefined();
    });
  });

  describe("given a question with an explanation", () => {
    it("keeps it", () => {
      expect(
        toBundleQuestion(
          { ...question, explanation: { pl: "Dlaczego?" } },
          quiz,
        )?.explanation,
      ).toEqual({ pl: "Dlaczego?" });
    });
  });
});
