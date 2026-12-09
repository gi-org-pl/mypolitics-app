import { describe, expect, it } from "vitest";

import { createTestContext, testId } from "./aiReply.fixtures";
import { readAiQuizAnswer } from "./readAiQuizAnswer";

const IDS = { orientations: { piesi: "o-1" } };

describe("readAiQuizAnswer()", () => {
  describe("given a scale answer whose effect has no weight", () => {
    it("gives the effect its step's weight", () => {
      expect(
        readAiQuizAnswer(
          {
            copies: [{ key: "text", value: "Zdecydowanie się zgadzam" }],
            config: [{ key: "step", value: "agree_strongly" }],
            effects: ["piesi"],
          },
          0,
          4,
          createTestContext(IDS),
        ),
      ).toEqual({
        id: testId(1),
        position: 0,
        effects: [{ orientationId: "o-1", weight: 2 }],
        config: [{ key: "step", value: "agree_strongly" }],
        copies: [
          { key: "text", lang: "pl", value: "Zdecydowanie się zgadzam" },
        ],
      });
    });
  });

  describe("given an answer with its own weight", () => {
    it("gives its effects that weight", () => {
      const answer = readAiQuizAnswer(
        { config: [{ key: "weight", value: 3 }], effects: ["piesi"] },
        1,
        0,
        createTestContext(IDS),
      );

      expect(answer?.effects).toEqual([{ orientationId: "o-1", weight: 3 }]);
    });
  });

  describe("given a custom answer without a weight", () => {
    it("gives its effects the weight of a custom answer", () => {
      const answer = readAiQuizAnswer(
        { effects: ["piesi"] },
        1,
        0,
        createTestContext(IDS),
      );

      expect(answer?.effects).toEqual([{ orientationId: "o-1", weight: 1 }]);
    });
  });

  describe("given something that is not an object", () => {
    it("reports it at the answer's place", () => {
      const context = createTestContext();

      expect(readAiQuizAnswer("Tak", 2, 5, context)).toBeUndefined();
      expect(context.problems[0]).toMatchObject({
        place: { list: "questions", index: 5, answer: 2 },
      });
    });
  });
});
