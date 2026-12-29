import { describe, expect, it } from "vitest";

import { splitQuestionsBySize } from "./splitQuestionsBySize";

const SURVEY = { title: "Quiz" }; // 31 bytes with an empty list of questions
const QUESTIONS = [{ id: "ą" }, { id: "b" }, { id: "c" }]; // 11, 10, 10 bytes

describe("splitQuestionsBySize()", () => {
  describe("given questions that fit with the survey", () => {
    it("keeps them all together", () => {
      expect(splitQuestionsBySize(SURVEY, QUESTIONS, 65)).toEqual({
        together: QUESTIONS,
        after: [],
      });
    });
  });

  describe("given more questions than fit", () => {
    it("leaves the last ones for after, in their order", () => {
      expect(splitQuestionsBySize(SURVEY, QUESTIONS, 43)).toEqual({
        together: QUESTIONS.slice(0, 1),
        after: QUESTIONS.slice(1),
      });
    });

    it("counts the bytes of a letter, not the letters", () => {
      expect(splitQuestionsBySize(SURVEY, QUESTIONS, 42).together).toEqual([]);
    });
  });

  describe("given a big question before a small one", () => {
    it("does not put the small one before it", () => {
      const questions = [{ id: "b".repeat(100) }, { id: "c" }];

      expect(splitQuestionsBySize(SURVEY, questions, 60)).toEqual({
        together: [],
        after: questions,
      });
    });
  });
});
