import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";

import { toAverageFinishTime } from "./toAverageFinishTime";

const questions = (count: number) =>
  Array.from({ length: count }, () => ({})) as QuizDraft["questions"];

describe("toAverageFinishTime()", () => {
  describe("given a quiz with its own time", () => {
    it("gives that time in whole minutes", () => {
      expect(
        toAverageFinishTime({
          config: [{ key: "averageFinishTime", value: 12.4 }],
          questions: questions(3),
        }),
      ).toBe(12);
    });
  });

  describe("given a quiz without a time", () => {
    it("estimates it from its questions", () => {
      expect(
        toAverageFinishTime({ config: [], questions: questions(40) }),
      ).toBe(10);
    });

    it("never gives less than a minute", () => {
      expect(toAverageFinishTime({ config: [], questions: questions(0) })).toBe(
        1,
      );
    });
  });

  describe("given a time that is not a positive number", () => {
    it("estimates it instead", () => {
      expect(
        toAverageFinishTime({
          config: [{ key: "averageFinishTime", value: 0 }],
          questions: questions(8),
        }),
      ).toBe(2);
    });
  });
});
