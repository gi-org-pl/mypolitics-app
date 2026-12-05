import { describe, expect, it } from "vitest";

import { SURVEY_SCALE_ANSWER_KINDS } from "@/constants/survey";
import {
  type LegacyQuestion,
  legacyEffectsSchema,
  legacyQuestionSchema,
} from "@/services/api/schemas/legacyQuiz";

import {
  LEGACY_IDS,
  legacyEffects,
  legacyQuiz,
  MOCK_IDS,
} from "./legacyQuiz.fixtures";
import { toMockQuestion } from "./toMockQuestion";

const question = legacyQuestionSchema.parse(legacyQuiz.questions[0]);
const { effects } = legacyEffectsSchema.parse(legacyEffects).questions[0];
const quiz = {
  surveyId: MOCK_IDS.survey,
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

describe("toMockQuestion", () => {
  describe("given a question on the scale with agreeing and disagreeing effects", () => {
    it("is an AGREE_OR_DISAGREE question of the mock survey, in its category", () => {
      expect(toMockQuestion(question, quiz)).toMatchObject({
        id: MOCK_IDS.firstQuestion,
        surveyId: MOCK_IDS.survey,
        categoryId: MOCK_IDS.category,
        text: "Podatki powinny być wyższe.",
        explanation: null,
        answerType: "AGREE_OR_DISAGREE",
        status: "LIVE",
      });
    });

    it("has the four steps of the scale, each feeding its side with its weight", () => {
      expect(toMockQuestion(question, quiz)?.possibleAnswers).toEqual([
        {
          id: MOCK_IDS.firstQuestionAnswers[0],
          text: "Zdecydowanie za",
          weight: 2,
          questionId: MOCK_IDS.firstQuestion,
          orientationIds: [MOCK_IDS.left, MOCK_IDS.party],
        },
        {
          id: MOCK_IDS.firstQuestionAnswers[1],
          text: "Częściowo za",
          weight: 1,
          questionId: MOCK_IDS.firstQuestion,
          orientationIds: [MOCK_IDS.left, MOCK_IDS.party],
        },
        {
          id: MOCK_IDS.firstQuestionAnswers[2],
          text: "Częściowo przeciw",
          weight: 1,
          questionId: MOCK_IDS.firstQuestion,
          orientationIds: [MOCK_IDS.right],
        },
        {
          id: MOCK_IDS.firstQuestionAnswers[3],
          text: "Zdecydowanie przeciw",
          weight: 2,
          questionId: MOCK_IDS.firstQuestion,
          orientationIds: [MOCK_IDS.right],
        },
      ]);
    });

    it("words the steps so that the app reads each as its step", () => {
      expect(
        toMockQuestion(question, quiz)?.possibleAnswers.map(({ text }) =>
          SURVEY_SCALE_ANSWER_KINDS.get(text.toLowerCase()),
        ),
      ).toEqual(["strongly-agree", "agree", "disagree", "strongly-disagree"]);
    });

    it("drops an orientation the quiz does not have, and names each once", () => {
      const answers = toMockQuestion(question, {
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
      const answers = toMockQuestion(question, {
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
        toMockQuestion(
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
            id: "606d89af-9e9c-4380-8006-455172000200",
            text: "Ideowo",
            weight: 3,
            questionId: MOCK_IDS.firstQuestion,
            orientationIds: [MOCK_IDS.left],
          },
          {
            id: "606d89af-9e9c-4380-8006-455172000202",
            text: "Pomiń",
            weight: 0,
            questionId: MOCK_IDS.firstQuestion,
            orientationIds: [],
          },
        ],
      });
    });
  });

  describe("given a question with both the scale and the author's own answers", () => {
    it("is ONE_OF_MANY with the steps of the scale first", () => {
      const reply = toMockQuestion(
        { ...question, answerType: "ALL", possibleAnswers: customAnswers },
        quiz,
      );

      expect(reply?.answerType).toBe("ONE_OF_MANY");
      expect(reply?.possibleAnswers.map(({ text }) => text)).toEqual([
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
        toMockQuestion({ ...question, possibleAnswers: customAnswers }, quiz)
          ?.possibleAnswers,
      ).toHaveLength(4);
    });
  });

  describe("given a question in a category the quiz does not have, or in none", () => {
    it("has no category", () => {
      expect(
        toMockQuestion({ ...question, categoryId: "" }, quiz)?.categoryId,
      ).toBeNull();
      expect(
        toMockQuestion(
          { ...question, categoryId: "aaaaaaaaaaaaaaaaaaaaaaaa" },
          quiz,
        )?.categoryId,
      ).toBeNull();
    });
  });

  describe("given a question that cannot be asked", () => {
    it("is left out when it has no Polish text", () => {
      expect(
        toMockQuestion({ ...question, text: { pl: null } }, quiz),
      ).toBeUndefined();
    });

    it("is left out when no answer is left", () => {
      expect(
        toMockQuestion(
          { ...question, answerType: "CUSTOM_ONLY", possibleAnswers: null },
          quiz,
        ),
      ).toBeUndefined();
    });
  });

  describe("given a question with an explanation", () => {
    it("keeps it", () => {
      expect(
        toMockQuestion({ ...question, explanation: { pl: "Dlaczego?" } }, quiz)
          ?.explanation,
      ).toBe("Dlaczego?");
    });
  });
});
