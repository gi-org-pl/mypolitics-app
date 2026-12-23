import { describe, expect, it } from "vitest";

import { orientationResponseSchema } from "@/services/api/schemas/orientation";
import {
  axisResponseSchema,
  categoryResponseSchema,
  possibleAnswerResponseSchema,
  questionResponseSchema,
  surveyResponseSchema,
} from "@/services/api/schemas/survey";
import { MOCK_IDS } from "@/services/api/utils/quiz-bundle/legacyQuiz.fixtures";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { SurveyLoadStatus } from "@/types/survey";

import { quizBundle } from "./quizBundle.fixtures";
import { toMockSurveyReply } from "./toMockSurveyReply";

const ids = { surveyId: MOCK_IDS.survey, projectId: MOCK_IDS.project };

describe("toMockSurveyReply", () => {
  describe("given the survey and the axes of an upload bundle", () => {
    const reply = toMockSurveyReply(quizBundle, ids);

    it("is the survey as the API sends it, in its language, under the identifiers it is given", () => {
      expect(reply).toMatchObject({
        id: MOCK_IDS.survey,
        slugs: [],
        title: "Test na kraje testowe",
        description: "Sprawdź swoje poglądy!",
        createdAt: null,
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
        categories: [
          { id: MOCK_IDS.category, name: "Gospodarka", weight: 1 },
          { id: MOCK_IDS.secondCategory, name: "Ekologia", weight: 2 },
        ],
      });
      expect(reply.orientations[0]).toEqual({
        id: MOCK_IDS.left,
        type: "IDEOLOGY",
        generalName: "Lewica",
        description: "Opis: Lewica",
        color: "#f44336",
        logoUrl:
          "https://files.mypolitics.pl/icons/606d86439e9c38000644d1c3.png",
        avatar: null,
        explanation: null,
        longDescription: null,
        slogan: null,
        website: null,
        isHidden: false,
        isOfficial: false,
        linkedOrientations: [],
        surveyId: MOCK_IDS.survey,
      });
      expect(reply.axis).toEqual(
        quizBundle.axes.map((axis) => ({
          ...axis,
          categoryId: null,
          isMain: false,
        })),
      );
    });

    it("has the slug the mock serves it at, when it is given one", () => {
      expect(
        toMockSurveyReply(quizBundle, { ...ids, slug: "testowy" }).slugs,
      ).toEqual(["testowy"]);
    });

    it("gives each answer an identifier made from its question's, by its place", () => {
      expect(reply.questions[0]).toMatchObject({
        id: MOCK_IDS.firstQuestion,
        surveyId: MOCK_IDS.survey,
        categoryId: MOCK_IDS.category,
        text: "Podatki powinny być wyższe.",
        explanation: null,
        answerType: "AGREE_OR_DISAGREE",
        status: "LIVE",
      });
      expect(reply.questions[0].possibleAnswers).toEqual([
        {
          id: MOCK_IDS.firstQuestionAnswers[0],
          text: "Zdecydowanie za",
          type: "CUSTOM",
          weight: 2,
          questionId: MOCK_IDS.firstQuestion,
          orientationIds: [MOCK_IDS.left, MOCK_IDS.party],
        },
        expect.objectContaining({ id: MOCK_IDS.firstQuestionAnswers[1] }),
        expect.objectContaining({ id: MOCK_IDS.firstQuestionAnswers[2] }),
        expect.objectContaining({ id: MOCK_IDS.firstQuestionAnswers[3] }),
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
        expect.objectContaining({
          id: MOCK_IDS.secondCategory,
          name: "Ekologia",
        }),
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

  describe("given the fields an upload bundle made in the editor holds", () => {
    const [left, ...rest] = quizBundle.survey.orientations;
    const [axis] = quizBundle.axes;
    const [question, ...otherQuestions] = quizBundle.survey.questions;
    const [answer, ...otherAnswers] = question.possibleAnswers;
    const reply = toMockSurveyReply(
      {
        survey: {
          ...quizBundle.survey,
          orientations: [
            {
              ...left,
              longDescription: { pl: "Długo" },
              slogan: { pl: "Naprzód" },
              website: "https://lewica.example.com",
              isHidden: true,
              isOfficial: true,
            },
            ...rest,
          ],
          categories: quizBundle.survey.categories.map((category) => ({
            ...category,
            isHidden: true,
          })),
          questions: [
            {
              ...question,
              possibleAnswers: [
                { ...answer, type: "STRONGLY_AGREE" },
                ...otherAnswers,
              ],
            },
            ...otherQuestions,
          ],
        },
        axes: [
          {
            ...axis,
            name: { pl: "Oś", en: "Axis" },
            categoryId: MOCK_IDS.category,
            isMain: true,
          },
        ],
      },
      ids,
    );

    it("sends them as the API does, in the bundle's language", () => {
      expect(reply.orientations[0]).toMatchObject({
        longDescription: "Długo",
        slogan: "Naprzód",
        website: "https://lewica.example.com",
        isHidden: true,
        isOfficial: true,
      });
      expect(reply.categories.every(({ isHidden }) => isHidden)).toBe(true);
      expect(reply.questions[0].possibleAnswers[0].type).toBe("STRONGLY_AGREE");
      expect(reply.axis[0]).toMatchObject({
        name: "Oś",
        categoryId: MOCK_IDS.category,
        isMain: true,
      });
    });
  });

  describe("given an orientation with an avatar string", () => {
    const [left, ...rest] = quizBundle.survey.orientations;
    const reply = toMockSurveyReply(
      {
        ...quizBundle,
        survey: {
          ...quizBundle.survey,
          orientations: [{ ...left, avatar: "1;3;1:1" }, ...rest],
        },
      },
      ids,
    );

    it("sends it as the API does, and null for the orientations without one", () => {
      expect(reply.orientations.map(({ avatar }) => avatar)).toEqual([
        "1;3;1:1",
        null,
        null,
        null,
      ]);
    });

    it("is drawn by the app in place of the orientation's image", () => {
      const read = readSurvey(reply, [], MOCK_IDS.survey, "pl");

      if (read.status !== SurveyLoadStatus.Ready) throw new Error("not read");

      expect(read.survey.orientations[0].avatar).toMatchObject({
        kind: "drawing",
        config: { style: "05", symbol: "mp-rose" },
      });
      expect(read.survey.orientations[1].avatar).toBeUndefined();
    });
  });

  describe("given a bundle with texts the survey's language does not have, and an explanation", () => {
    it("sends null for each missing text and keeps the explanations", () => {
      const [orientation] = quizBundle.survey.orientations;
      const [question] = quizBundle.survey.questions;
      const reply = toMockSurveyReply(
        {
          axes: [],
          survey: {
            ...quizBundle.survey,
            title: { en: "Test" },
            orientations: [
              { ...orientation, explanation: { pl: "Dlaczego lewica?" } },
            ],
            categories: [],
            questions: [
              {
                ...question,
                categoryId: null,
                text: { en: "Taxes should be higher." },
                explanation: { pl: "Dlaczego?" },
                possibleAnswers: [
                  { text: { en: "Yes" }, weight: 1, orientationIds: [] },
                ],
              },
            ],
          },
        },
        ids,
      );

      expect(reply.title).toBeNull();
      expect(reply.orientations[0].explanation).toBe("Dlaczego lewica?");
      expect(reply.questions[0].text).toBe("");
      expect(reply.questions[0].explanation).toBe("Dlaczego?");
      expect(reply.questions[0].possibleAnswers[0].text).toBe("");
    });
  });
});
