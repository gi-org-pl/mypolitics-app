import { describe, expect, it } from "vitest";
import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import { orientationResponseSchema } from "@/services/api/schemas/orientation";
import {
  axisResponseSchema,
  categoryResponseSchema,
  possibleAnswerResponseSchema,
  questionResponseSchema,
  surveyResponseSchema,
} from "@/services/api/schemas/survey";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { SurveyLoadStatus } from "@/types/survey";

import {
  LEGACY_IDS,
  legacyEffects,
  legacyQuiz,
  MOCK_IDS,
} from "./legacyQuiz.fixtures";
import { toMockSurvey } from "./toMockSurvey";

const quiz = legacyQuizSchema.parse(legacyQuiz);
const effects = legacyEffectsSchema.parse(legacyEffects);

describe("toMockSurvey", () => {
  describe("given a quiz of the old site and its effects", () => {
    const reply = toMockSurvey(quiz, effects);

    it("is the survey as the API sends it, in Polish, of the project made from it", () => {
      expect(reply).toMatchObject({
        id: MOCK_IDS.survey,
        title: "Test na kraje testowe",
        description: "Sprawdź swoje poglądy!",
        createdAt: "2021-04-07T10:05:31.069Z",
        type: "OFFICIAL",
        isPublic: true,
        logoUrl: null,
        imageUrl: null,
        averageFinishTime: 11,
        projectId: MOCK_IDS.project,
        version: null,
        algorithm: "default",
        authors: [],
        defaultLanguage: "pl",
        supportedLanguages: ["pl"],
        categories: [{ id: MOCK_IDS.category, name: "Gospodarka", weight: 1 }],
      });
      expect(reply.orientations.map(({ id }) => id)).toEqual([
        MOCK_IDS.left,
        MOCK_IDS.right,
        MOCK_IDS.ecology,
        MOCK_IDS.party,
      ]);
      expect(reply.axis.map(({ id }) => id)).toEqual([MOCK_IDS.axis]);
      expect(
        reply.questions.map(({ id, categoryId }) => [id, categoryId]),
      ).toEqual([
        [MOCK_IDS.firstQuestion, MOCK_IDS.category],
        [MOCK_IDS.secondQuestion, null],
      ]);
    });

    it("gives each question the effects of its own", () => {
      expect(
        reply.questions[1].possibleAnswers.map(
          ({ orientationIds }) => orientationIds,
        ),
      ).toEqual([
        [MOCK_IDS.ecology],
        [MOCK_IDS.ecology],
        [MOCK_IDS.right],
        [MOCK_IDS.right],
      ]);
    });

    it("passes the app's schemas, record by record", () => {
      expect(surveyResponseSchema.safeParse(reply).success).toBe(true);

      for (const orientation of reply.orientations) {
        expect(orientationResponseSchema.safeParse(orientation).success).toBe(
          true,
        );
      }

      for (const category of reply.categories) {
        expect(categoryResponseSchema.safeParse(category).success).toBe(true);
      }

      for (const axis of reply.axis) {
        expect(axisResponseSchema.safeParse(axis).success).toBe(true);
      }

      for (const question of reply.questions) {
        expect(questionResponseSchema.safeParse(question).success).toBe(true);

        for (const answer of question.possibleAnswers) {
          expect(possibleAnswerResponseSchema.safeParse(answer).success).toBe(
            true,
          );
        }
      }
    });

    it("is read by the app with every record it holds", () => {
      const read = readSurvey(reply, [], MOCK_IDS.survey, "pl");

      expect(read.status).toBe(SurveyLoadStatus.Ready);

      if (read.status !== SurveyLoadStatus.Ready) return;

      expect(read.survey).toMatchObject({
        id: MOCK_IDS.survey,
        name: "Test na kraje testowe",
        isOfficial: true,
        supportedLanguages: ["pl"],
      });
      expect(
        read.survey.orientations.map(({ id, type, name }) => [id, type, name]),
      ).toEqual([
        [MOCK_IDS.left, "ideology", "Lewica"],
        [MOCK_IDS.right, "ideology", "Prawica"],
        [MOCK_IDS.ecology, "ideology", "Ekologia"],
        [MOCK_IDS.party, "party", "Partia Testowa"],
      ]);
      expect(read.survey.axes).toEqual([
        expect.objectContaining({
          id: MOCK_IDS.axis,
          name: "Lewica-Prawica",
          negativeOrientationIds: [MOCK_IDS.left],
          positiveOrientationIds: [MOCK_IDS.right],
        }),
      ]);
      expect(read.survey.categories).toEqual([
        expect.objectContaining({ id: MOCK_IDS.category, name: "Gospodarka" }),
      ]);
      expect(
        read.survey.questions.map(({ answerType, possibleAnswers }) => [
          answerType,
          possibleAnswers.length,
        ]),
      ).toEqual([
        ["agree-or-disagree", 4],
        ["agree-or-disagree", 4],
      ]);
    });
  });

  describe("given an axis whose pole the quiz does not have", () => {
    it("leaves it out", () => {
      expect(
        toMockSurvey(
          {
            ...quiz,
            axes: [
              ...(quiz.axes ?? []),
              {
                id: "61b3dcb6a18edb0007035a0b",
                positiveOrientations: LEGACY_IDS.left,
                negativeOrientations: "aaaaaaaaaaaaaaaaaaaaaaaa",
              },
            ],
          },
          effects,
        ).axis.map(({ id }) => id),
      ).toEqual([MOCK_IDS.axis]);
    });
  });

  describe("given records that repeat an identifier, or a question that cannot be asked", () => {
    it("keeps the first of each and leaves the question out", () => {
      const reply = toMockSurvey(
        {
          ...quiz,
          categories: [
            ...(quiz.categories ?? []),
            { id: LEGACY_IDS.category, name: { pl: "Inna" } },
          ],
          axes: [...(quiz.axes ?? []), ...(quiz.axes ?? [])],
          questions: [
            ...quiz.questions,
            { ...quiz.questions[0], text: { pl: "Druga kopia" } },
            {
              ...quiz.questions[1],
              id: "606d89e39e9c38000645571a",
              text: null,
            },
          ],
        },
        effects,
      );

      expect(reply.categories).toEqual([
        { id: MOCK_IDS.category, name: "Gospodarka", weight: 1 },
      ]);
      expect(reply.axis).toHaveLength(1);
      expect(reply.questions.map(({ text }) => text)).toEqual([
        "Podatki powinny być wyższe.",
        "Lasy są ważniejsze od dróg.",
      ]);
    });
  });

  describe("given a quiz that leaves out what it may", () => {
    it("takes the defaults of the API", () => {
      const reply = toMockSurvey(
        {
          id: LEGACY_IDS.survey,
          supportedLanguages: ["POLISH"],
          orientations: [],
          questions: quiz.questions,
        },
        { questions: [] },
      );

      expect(reply).toMatchObject({
        title: null,
        description: null,
        createdAt: null,
        type: "COMMUNITY",
        isPublic: true,
        averageFinishTime: null,
        orientations: [],
        categories: [],
        axis: [],
      });
      expect(reply.questions).toHaveLength(2);
    });

    it("gives a category with no weight the weight of 1", () => {
      expect(
        toMockSurvey(
          { ...quiz, categories: [{ id: LEGACY_IDS.category, weight: null }] },
          effects,
        ).categories,
      ).toEqual([{ id: MOCK_IDS.category, name: null, weight: 1 }]);
    });
  });
});
