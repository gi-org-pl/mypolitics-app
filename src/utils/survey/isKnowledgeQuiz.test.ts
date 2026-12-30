import { describe, expect, it } from "vitest";

import type { SurveyQuestion } from "@/types/survey";

import { isKnowledgeQuiz } from "./isKnowledgeQuiz";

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
});
