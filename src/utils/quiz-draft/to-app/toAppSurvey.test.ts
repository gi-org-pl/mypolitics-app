import { describe, expect, it } from "vitest";
import { surveyToQuizDraft } from "@/services/draft-store/utils/api-import/surveyToQuizDraft";
import type { DoneQuestion } from "@/types/checkpoint";
import type { Survey } from "@/types/survey";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";
import { getRunningScores } from "@/utils/running-state/scores/getRunningScores";

import { toAppSurvey } from "./toAppSurvey";

const NOW = new Date("2026-12-05T12:00:00.000Z");

// The same answer to every question: the n-th answer, wrapping around.
const answerAll = (survey: Survey, pick: number): DoneQuestion[] =>
  survey.questions.map((question) => ({
    question,
    answer: question.possibleAnswers[pick % question.possibleAnswers.length],
  }));

describe("toAppSurvey()", () => {
  describe("given the live identity quiz, imported and mapped back", () => {
    const mapped = toAppSurvey(
      surveyToQuizDraft({ pl: identityQuiz }, "pl", NOW),
      "pl",
    );

    it("equals what the API reading gives, apart from the draft's languages and answer types, and the authors and tags a draft has none of", () => {
      const withoutSteps = {
        ...mapped,
        questions: mapped.questions.map((question) => ({
          ...question,
          answerType: "other",
          possibleAnswers: question.possibleAnswers.map(
            ({ step: _step, ...answer }) => answer,
          ),
        })),
      };

      expect(withoutSteps).toEqual({
        ...identityQuiz,
        authors: undefined,
        tags: undefined,
        defaultLanguage: "pl",
        supportedLanguages: ["pl"],
        // An orientation the API sends with no image of its own is drawn in
        // the editor with the icon that fits its name.
        orientations: identityQuiz.orientations.map((orientation) => {
          if (
            orientation.imageUrl ||
            orientation.imageUrlForms ||
            orientation.avatar
          ) {
            return orientation;
          }
          const icon = getNameIcon(orientation.name ?? "");

          return {
            ...orientation,
            icon,
            imageUrl: toOrientationIconUrl(icon, orientation.color),
          };
        }),
      });
    });

    it("scores a fixed set of answers exactly as the quiz from the API", () => {
      for (const pick of [0, 1, 2, 3]) {
        expect(getRunningScores(mapped, answerAll(mapped, pick), [])).toEqual(
          getRunningScores(identityQuiz, answerAll(identityQuiz, pick), []),
        );
      }
    });
  });

  describe("given the test quiz", () => {
    const survey = toAppSurvey(createTestDraft(), "pl");

    it("gives a scale answer its step, and a custom one none", () => {
      expect(
        survey.questions[0].possibleAnswers.map(({ step }) => step),
      ).toEqual(["strongly-agree", undefined]);
    });

    it("makes a question with every answer on the scale a scale question", () => {
      const draft = createTestDraft();

      draft.questions[0].answers[1].config = [
        { key: "step", value: "disagree" },
      ];

      expect(toAppSurvey(draft, "pl").questions[0].answerType).toBe(
        "agree-or-disagree",
      );
    });

    it("keeps the categories' importance and visibility", () => {
      const draft = createTestDraft();

      draft.categories[0].config = [
        { key: "importance", value: 2 / 3 },
        { key: "hidden", value: true },
      ];

      expect(
        toAppSurvey(draft, "pl").categories.map(({ weight, isHidden }) => [
          weight,
          isHidden,
        ]),
      ).toEqual([[2 / 3, true]]);
    });

    it("reads a language the quiz lacks in its default language", () => {
      expect(toAppSurvey(createTestDraft(), "en").name).toBe(
        "Jakie miasto chcesz?",
      );
    });
  });

  describe("given items stored out of order", () => {
    it("returns them by position", () => {
      const draft = createTestDraft();

      draft.orientations = [...draft.orientations].reverse();

      expect(toAppSurvey(draft, "pl").orientations[0].id).toBe(
        createTestDraft().orientations[0].id,
      );
    });
  });

  describe("given a draft without quiz settings or category importance", () => {
    it("uses the app's defaults", () => {
      const draft = createTestDraft();

      draft.categories[0].config = [];

      const survey = toAppSurvey(draft, "pl");

      expect([
        survey.isOfficial,
        survey.averageFinishTime,
        survey.algorithm,
        survey.categories[0].weight,
      ]).toEqual([false, undefined, undefined, 1]);
    });
  });
});
