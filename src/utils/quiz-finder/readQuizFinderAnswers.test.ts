import { describe, expect, it } from "vitest";
import { QUIZ_FINDER_QUESTIONS as ASKED } from "@/constants/quiz-finder";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { getQuizFinderQuestions } from "./getQuizFinderQuestions";
import { readQuizFinderAnswers } from "./readQuizFinderAnswers";

const QUIZ_FINDER_QUESTIONS = getQuizFinderQuestions(ASKED, QUIZ_CATALOGUE);

describe("readQuizFinderAnswers()", () => {
  describe("given answers of the questions in order", () => {
    it("reads them", () => {
      expect(
        readQuizFinderAnswers("history.any.short", QUIZ_FINDER_QUESTIONS),
      ).toEqual(["history", "any", "short"]);
      expect(readQuizFinderAnswers("world", QUIZ_FINDER_QUESTIONS)).toEqual([
        "world",
      ]);
    });
  });

  describe("given a value that is not an answer of its question", () => {
    it("keeps what comes before it", () => {
      expect(
        readQuizFinderAnswers("history.short.short", QUIZ_FINDER_QUESTIONS),
      ).toEqual(["history"]);
      expect(
        readQuizFinderAnswers("history.any.any.any", QUIZ_FINDER_QUESTIONS),
      ).toEqual(["history", "any", "any"]);
    });
  });

  describe("given nothing", () => {
    it("reads no answers", () => {
      expect(readQuizFinderAnswers(null, QUIZ_FINDER_QUESTIONS)).toEqual([]);
      expect(readQuizFinderAnswers("", QUIZ_FINDER_QUESTIONS)).toEqual([]);
    });
  });
});
