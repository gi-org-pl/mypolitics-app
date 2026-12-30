import { describe, expect, it } from "vitest";

import { readQuizListMinimum } from "./readQuizListMinimum";

describe("readQuizListMinimum()", () => {
  describe("given a number of quizzes", () => {
    it("reads it", () => {
      expect(readQuizListMinimum(" 24 ")).toBe(24);
    });

    it("reads 0, which is a list that may be empty and not a list that is not needed", () => {
      expect(readQuizListMinimum("0")).toBe(0);
    });
  });

  describe("given no value", () => {
    it.each([undefined, null, "", " "])("needs no list (%j)", (value) => {
      expect(readQuizListMinimum(value)).toBeUndefined();
    });
  });

  describe("given anything else", () => {
    it.each(["-1", "00", "2.5", "true", "24 quizzes"])(
      "stops the build (%j)",
      (value) => {
        expect(() => readQuizListMinimum(value)).toThrow("VITE_QUIZ_LIST_MIN");
      },
    );
  });
});
