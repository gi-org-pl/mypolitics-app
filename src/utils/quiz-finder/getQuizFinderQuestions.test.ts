import { describe, expect, it } from "vitest";
import { QUIZ_FINDER_QUESTIONS } from "@/constants/quiz-finder";
import type { QuizFinderQuestion } from "@/types/quiz-finder";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { getQuizFinderQuestions } from "./getQuizFinderQuestions";

const ids = (questions: QuizFinderQuestion[]) =>
  questions.map(({ id, answers }) => [id, answers.map((answer) => answer.id)]);

describe("getQuizFinderQuestions()", () => {
  describe("given the catalogue of the app", () => {
    it("offers every topic, kind of result and length some quiz has, each question closed by the answer that asks nothing", () => {
      expect(
        ids(getQuizFinderQuestions(QUIZ_FINDER_QUESTIONS, QUIZ_CATALOGUE)),
      ).toEqual([
        [
          "topic",
          ["elections", "politics", "history", "world", "entertainment", "any"],
        ],
        ["result", ["identity", "ideology", "party", "candidate", "any"]],
        ["time", ["short", "medium", "long", "any"]],
      ]);
    });
  });

  describe("given a catalogue that has only some of them", () => {
    it("leaves out the answers no quiz meets, and a question with one answer left", () => {
      const catalogue = [
        createCatalogueQuiz({ slug: "a", tags: ["history"], minutes: 8 }),
        createCatalogueQuiz({ slug: "b", tags: ["world"], minutes: 9 }),
      ];

      expect(
        ids(getQuizFinderQuestions(QUIZ_FINDER_QUESTIONS, catalogue)),
      ).toEqual([["topic", ["history", "world", "any"]]]);
    });
  });
});
