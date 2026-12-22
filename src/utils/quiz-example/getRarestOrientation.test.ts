import { describe, expect, it } from "vitest";

import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getRarestOrientation } from "./getRarestOrientation";

const { questions } = createSurvey();
const knowledge = questions.map((question) => ({
  ...question,
  possibleAnswers: question.possibleAnswers.map((answer, index) => ({
    ...answer,
    orientationIds: index === 0 ? ["correct"] : ["wrong", "loud"],
  })),
}));

describe("getRarestOrientation()", () => {
  describe("given the ends of a quiz that checks knowledge", () => {
    it("returns the one a single answer of each question points at", () => {
      expect(getRarestOrientation(["wrong", "correct"], knowledge)).toBe(
        "correct",
      );
    });
  });

  describe("given orientations as common as each other", () => {
    it("returns the first", () => {
      expect(getRarestOrientation(["loud", "wrong"], knowledge)).toBe("loud");
    });
  });

  describe("given no orientation", () => {
    it("returns nothing", () => {
      expect(getRarestOrientation([], knowledge)).toBeUndefined();
    });
  });
});
