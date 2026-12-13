import { describe, expect, it } from "vitest";

import {
  QUIZ_FINDER_ANY_ANSWER,
  QUIZ_FINDER_QUESTIONS,
} from "@/constants/quiz-finder";

import { getChosenAnswer } from "./getChosenAnswer";

const [topic] = QUIZ_FINDER_QUESTIONS;

describe("getChosenAnswer()", () => {
  describe("given an answer of the question", () => {
    it("is that answer", () => {
      expect(getChosenAnswer(topic!, "history").id).toBe("history");
    });
  });

  describe("given an id that is none of its answers", () => {
    it("is the answer that asks nothing", () => {
      expect(getChosenAnswer(topic!, "nope")).toBe(QUIZ_FINDER_ANY_ANSWER);
      expect(getChosenAnswer(topic!, undefined)).toBe(QUIZ_FINDER_ANY_ANSWER);
    });
  });
});
