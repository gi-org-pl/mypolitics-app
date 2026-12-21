import { describe, expect, it } from "vitest";

import { quizBundle } from "@/services/api/utils/mock/quizBundle.fixtures";
import { MOCK_IDS } from "@/services/api/utils/quiz-bundle/legacyQuiz.fixtures";

import { bundleTextSchema, quizBundleSchema } from "./quizBundle";

const { survey, axes, resultSections } = quizBundle;
const [orientation] = survey.orientations;
const [question] = survey.questions;
const [answer] = question.possibleAnswers;

const isTaken = (bundle: unknown): boolean =>
  quizBundleSchema.safeParse(bundle).success;

const withSurvey = (changes: Partial<typeof survey>) => ({
  ...quizBundle,
  survey: { ...survey, ...changes },
});

describe("the schemas of an upload bundle", () => {
  describe("bundleTextSchema", () => {
    it("accepts a text in any of the API's languages", () => {
      expect(bundleTextSchema.safeParse({ pl: "Lewica" }).success).toBe(true);
      expect(
        bundleTextSchema.safeParse({ pl: "Lewica", en: "Left", ua: "Ліві" })
          .success,
      ).toBe(true);
    });

    it("refuses no language, a blank text and a language the API does not have", () => {
      for (const text of [{}, { pl: " " }, { pl: "Lewica", fr: "Gauche" }]) {
        expect(bundleTextSchema.safeParse(text).success).toBe(false);
      }
    });
  });

  describe("quizBundleSchema", () => {
    it("accepts a bundle the API takes", () => {
      expect(isTaken(quizBundle)).toBe(true);
    });

    it("accepts the fields of their own an orientation, a category, an answer and an axis have", () => {
      expect(
        isTaken({
          ...withSurvey({
            orientations: [
              {
                ...orientation,
                type: "VALUE",
                longDescription: { pl: "Długo" },
                slogan: { pl: "Naprzód" },
                website: "https://lewica.example.com",
                isHidden: true,
                isOfficial: false,
              },
              ...survey.orientations.slice(1),
            ],
            categories: survey.categories.map((category) => ({
              ...category,
              isHidden: true,
            })),
            questions: [
              {
                ...question,
                possibleAnswers: [
                  { ...answer, type: "AGREE" },
                  ...question.possibleAnswers.slice(1),
                ],
              },
              ...survey.questions.slice(1),
            ],
          }),
          axes: axes.map((axis) => ({
            ...axis,
            name: { pl: "Oś", en: "Axis" },
            categoryId: MOCK_IDS.category,
            isMain: true,
          })),
        }),
      ).toBe(true);
    });

    it("refuses a website that is not https", () => {
      expect(
        isTaken(
          withSurvey({
            orientations: [
              { ...orientation, website: "http://lewica.example.com" },
              ...survey.orientations.slice(1),
            ],
          }),
        ),
      ).toBe(false);
    });

    it("refuses a field the API does not take", () => {
      expect(isTaken({ ...quizBundle, id: MOCK_IDS.survey })).toBe(false);
      expect(isTaken(withSurvey({ ...survey, ...{ projectId: "x" } }))).toBe(
        false,
      );
      expect(
        isTaken({
          ...quizBundle,
          resultSections: [{ ...resultSections[0], id: MOCK_IDS.survey }],
        }),
      ).toBe(false);
      expect(
        isTaken(
          withSurvey({
            questions: [
              {
                ...question,
                possibleAnswers: [{ ...answer, ...{ id: MOCK_IDS.survey } }],
              },
            ],
          }),
        ),
      ).toBe(false);
    });

    it("refuses an identifier that is not a lower-case UUID v4", () => {
      expect(
        isTaken(
          withSurvey({
            orientations: [
              { ...orientation, id: orientation.id.toUpperCase() },
              ...survey.orientations.slice(1),
            ],
          }),
        ),
      ).toBe(false);
      expect(
        isTaken({
          ...quizBundle,
          axes: [{ ...axes[0], id: "606d83eb9e9c380006447f27" }],
        }),
      ).toBe(false);
    });

    it("refuses an answer with no positive weight, and a question with no answer", () => {
      expect(
        isTaken(
          withSurvey({
            questions: [
              { ...question, possibleAnswers: [{ ...answer, weight: 0 }] },
            ],
          }),
        ),
      ).toBe(false);
      expect(
        isTaken(
          withSurvey({ questions: [{ ...question, possibleAnswers: [] }] }),
        ),
      ).toBe(false);
    });

    it("refuses an orientation with no colour", () => {
      expect(
        isTaken(
          withSurvey({
            orientations: [
              { ...orientation, color: "" },
              ...survey.orientations.slice(1),
            ],
          }),
        ),
      ).toBe(false);
    });

    it("refuses a survey with one category", () => {
      expect(
        isTaken(
          withSurvey({
            categories: survey.categories.slice(0, 1),
            questions: [],
          }),
        ),
      ).toBe(false);
    });

    it("refuses a question that points outside the survey", () => {
      expect(
        isTaken(
          withSurvey({
            questions: [{ ...question, categoryId: MOCK_IDS.survey }],
          }),
        ),
      ).toBe(false);
      expect(
        isTaken(
          withSurvey({
            questions: [
              {
                ...question,
                possibleAnswers: [
                  { ...answer, orientationIds: [MOCK_IDS.survey] },
                ],
              },
            ],
          }),
        ),
      ).toBe(false);
    });

    it("refuses an axis or a section that points outside the quiz", () => {
      expect(
        isTaken({
          ...quizBundle,
          axes: [{ ...axes[0], positiveOrientations: [MOCK_IDS.survey] }],
        }),
      ).toBe(false);
      expect(
        isTaken({
          ...quizBundle,
          resultSections: [
            { ...resultSections[0], orientationIds: [MOCK_IDS.survey] },
          ],
        }),
      ).toBe(false);
      expect(
        isTaken({
          ...quizBundle,
          resultSections: [
            { ...resultSections[1], axisIds: [MOCK_IDS.survey] },
          ],
        }),
      ).toBe(false);
    });
  });
});
