import { describe, expect, it } from "vitest";
import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import { bundleSurveySchema } from "@/services/api/schemas/quizBundle";

import {
  LEGACY_IDS,
  legacyEffects,
  legacyQuiz,
  MOCK_IDS,
} from "./legacyQuiz.fixtures";
import { toBundleSurvey } from "./toBundleSurvey";

const quiz = legacyQuizSchema.parse(legacyQuiz);
const effects = legacyEffectsSchema.parse(legacyEffects);

describe("toBundleSurvey", () => {
  describe("given a quiz of the old site and its effects", () => {
    const survey = toBundleSurvey(quiz, effects);

    it("is the body of POST /v1/survey, in Polish, without a project or axes", () => {
      expect(survey).toMatchObject({
        title: { pl: "Test na kraje testowe" },
        description: { pl: "Sprawdź swoje poglądy!" },
        type: "OFFICIAL",
        isPublic: true,
        logoUrl: null,
        imageUrl: null,
        averageFinishTime: 11,
        supportedLanguages: ["pl"],
        defaultLanguage: "pl",
        categories: [
          { id: MOCK_IDS.category, name: { pl: "Gospodarka" }, weight: 1 },
          {
            id: MOCK_IDS.secondCategory,
            name: { pl: "Ekologia" },
            weight: 2,
          },
        ],
      });
      expect(survey).not.toHaveProperty("projectId");
      expect(survey).not.toHaveProperty("axis");
      expect(survey.orientations.map(({ id }) => id)).toEqual([
        MOCK_IDS.left,
        MOCK_IDS.right,
        MOCK_IDS.ecology,
        MOCK_IDS.party,
      ]);
      expect(
        survey.questions.map(({ id, categoryId }) => [id, categoryId]),
      ).toEqual([
        [MOCK_IDS.firstQuestion, MOCK_IDS.category],
        [MOCK_IDS.secondQuestion, null],
      ]);
    });

    it("gives each question the effects of its own", () => {
      expect(
        survey.questions[1].possibleAnswers.map(
          ({ orientationIds }) => orientationIds,
        ),
      ).toEqual([
        [MOCK_IDS.ecology],
        [MOCK_IDS.ecology],
        [MOCK_IDS.right],
        [MOCK_IDS.right],
      ]);
    });

    it("is a body the API takes", () => {
      expect(bundleSurveySchema.safeParse(survey).success).toBe(true);
    });
  });

  describe("given a quiz with one category", () => {
    it("sends it with none, its questions in none", () => {
      const survey = toBundleSurvey(
        { ...quiz, categories: quiz.categories?.slice(0, 1) },
        effects,
      );

      expect(survey.categories).toEqual([]);
      expect(survey.questions.map(({ categoryId }) => categoryId)).toEqual([
        null,
        null,
      ]);
      expect(bundleSurveySchema.safeParse(survey).success).toBe(true);
    });
  });

  describe("given records that repeat an identifier, or a question that cannot be asked", () => {
    it("keeps the first of each and leaves the question out", () => {
      const survey = toBundleSurvey(
        {
          ...quiz,
          categories: [
            ...(quiz.categories ?? []),
            { id: LEGACY_IDS.category, name: { pl: "Inna" } },
          ],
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

      expect(survey.categories.map(({ name }) => name)).toEqual([
        { pl: "Gospodarka" },
        { pl: "Ekologia" },
      ]);
      expect(survey.questions.map(({ text }) => text)).toEqual([
        { pl: "Podatki powinny być wyższe." },
        { pl: "Lasy są ważniejsze od dróg." },
      ]);
    });
  });

  describe("given a quiz that leaves out what it may", () => {
    it("takes the defaults of the API, and describes the quiz by its title", () => {
      const survey = toBundleSurvey(
        {
          id: LEGACY_IDS.survey,
          title: "Test",
          type: "PERSONAL",
          supportedLanguages: ["POLISH"],
          orientations: [],
          questions: quiz.questions,
        },
        { questions: [] },
      );

      expect(survey).toMatchObject({
        title: { pl: "Test" },
        description: { pl: "Test" },
        type: "COMMUNITY",
        isPublic: true,
        averageFinishTime: 0,
        orientations: [],
        categories: [],
      });
      expect(survey.questions).toHaveLength(2);
    });

    it("gives a category with no weight the weight of 1, and leaves out one with no name", () => {
      expect(
        toBundleSurvey(
          {
            ...quiz,
            categories: [
              { id: LEGACY_IDS.category, name: "Gospodarka", weight: null },
              { id: LEGACY_IDS.secondCategory, name: "Ekologia" },
              { id: "64ff8d1bf229b5165031b68a", name: null },
            ],
          },
          effects,
        ).categories,
      ).toEqual([
        { id: MOCK_IDS.category, name: { pl: "Gospodarka" }, weight: 1 },
        { id: MOCK_IDS.secondCategory, name: { pl: "Ekologia" }, weight: 1 },
      ]);
    });

    it("rounds the time it takes to whole minutes", () => {
      expect(
        toBundleSurvey({ ...quiz, averageFinishTime: 9.6 }, effects)
          .averageFinishTime,
      ).toBe(10);
    });
  });

  describe("given a quiz with no Polish title", () => {
    it("throws", () => {
      expect(() =>
        toBundleSurvey({ ...quiz, title: { pl: null } }, effects),
      ).toThrow(TypeError);
    });
  });
  describe("given a logo and a banner in an image store of the quizzes", () => {
    it("writes both on the app's own image host", () => {
      expect(
        toBundleSurvey(
          {
            ...quiz,
            logoUrl:
              "https://orlow.fra1.digitaloceanspaces.com/mypolitics2/public-w23.png?v=1",
            imageUrl:
              "https://mypolitics-cdn.s3-eu-central-1.amazonaws.com/banner.png",
          },
          effects,
        ),
      ).toMatchObject({
        logoUrl: "https://files.mypolitics.pl/mypolitics2/public-w23.png",
        imageUrl: "https://files.mypolitics.pl/banner.png",
      });
    });
  });
});
