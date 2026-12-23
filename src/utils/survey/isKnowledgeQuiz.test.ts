import { describe, expect, it } from "vitest";

import { getTemporaryQuizSurvey } from "@/services/api/client/getTemporaryQuizSurvey";
import { TEMPORARY_MOCKED_QUIZZES } from "@/services/api/temporary-quiz-data/mocked-quizzes";
import { SurveyLoadStatus, type SurveyQuestion } from "@/types/survey";

import { isKnowledgeQuiz } from "./isKnowledgeQuiz";

// The quizzes the app holds data for that ask what the taker knows, with the
// way each scores it. Every other one asks what the taker thinks.
const KNOWLEDGE_QUIZZES = [
  "civil-defence-in-a-crisis", // right and wrong
  "do-you-know-poland", // right
  "small-gesture-big-change", // right and wrong
  "us-states", // right
  "witkacy-uncovered", // right and wrong
  "world-leaders", // right
  "youth-councillor-in-practice", // right and wrong
];

// A question by what each of its answers scores for.
const createQuestion = (
  id: string,
  orientationIds: string[][],
  weight = 1,
): SurveyQuestion => ({
  id,
  text: `Pytanie ${id}`,
  answerType: "one-of-many",
  possibleAnswers: orientationIds.map((ids, index) => ({
    id: `${id}-a${index + 1}`,
    text: `Odpowiedź ${index + 1}`,
    weight,
    orientationIds: ids,
  })),
});

describe("isKnowledgeQuiz()", () => {
  describe("given a quiz that scores only its right answers", () => {
    it("checks knowledge", () => {
      expect(
        isKnowledgeQuiz({
          questions: [
            createQuestion("q1", [[], ["right"], [], []]),
            createQuestion("q2", [["right"], []], 3),
          ],
        }),
      ).toBe(true);
    });
  });

  describe("given a quiz that scores its wrong answers too", () => {
    it("checks knowledge", () => {
      expect(
        isKnowledgeQuiz({
          questions: [
            createQuestion("q1", [["wrong"], ["right"], ["wrong"]]),
            createQuestion("q2", [["right"], ["wrong"]]),
          ],
        }),
      ).toBe(true);
    });
  });

  describe("given a quiz with a question that has no right answer, or two", () => {
    it.each([[[[], [], []]], [[["right"], ["right"], []]]])(
      "does not check knowledge",
      (orientationIds) => {
        expect(
          isKnowledgeQuiz({
            questions: [
              createQuestion("q1", [[], ["right"], []]),
              createQuestion("q2", orientationIds),
            ],
          }),
        ).toBe(false);
      },
    );
  });

  describe("given a quiz of opinions on one axis", () => {
    it("does not check knowledge: neither end is the right one", () => {
      expect(
        isKnowledgeQuiz({
          questions: [
            createQuestion("q1", [["left"], ["right"]]),
            createQuestion("q2", [["right"], [], ["left"]]),
          ],
        }),
      ).toBe(false);
    });
  });

  describe("given a quiz that scores for many orientations", () => {
    it("does not check knowledge, also with one of them in every question once", () => {
      expect(
        isKnowledgeQuiz({
          questions: [
            createQuestion("q1", [["a"], ["b"], ["c"]]),
            createQuestion("q2", [["a"], ["b"], ["b"]]),
          ],
        }),
      ).toBe(false);
    });
  });

  describe("given a quiz whose answers score nothing", () => {
    it("does not check knowledge", () => {
      expect(
        isKnowledgeQuiz({
          questions: [createQuestion("q1", [["right"], []], 0)],
        }),
      ).toBe(false);
    });
  });

  describe("given the quizzes the app holds data for", () => {
    it("finds those that check knowledge, and no other", async () => {
      const found: string[] = [];

      for (const slug of Object.keys(TEMPORARY_MOCKED_QUIZZES)) {
        const load = await getTemporaryQuizSurvey(slug, "pl");

        if (load.status !== SurveyLoadStatus.Ready) {
          throw new Error(`The temporary data of ${slug} cannot be read`);
        }

        if (isKnowledgeQuiz(load.survey)) found.push(slug);
      }

      expect(found.sort()).toEqual(KNOWLEDGE_QUIZZES);
    });
  });
});
