import { describe, expect, it } from "vitest";

import { getAnswerTargetId } from "./getAnswerTargetId";
import { readAnswerTargetId } from "./readAnswerTargetId";

describe("readAnswerTargetId()", () => {
  describe("given the name of an answer", () => {
    it("reads the question and the answer back", () => {
      expect(readAnswerTargetId(getAnswerTargetId("q1", "a2"))).toEqual({
        questionId: "q1",
        answerId: "a2",
      });
    });
  });

  describe.each([
    ["an axis end", "axis:power:start"],
    ["no question", "answer::a2"],
    ["no answer", "answer:q1:"],
    ["more parts", "answer:q1:a2:x"],
  ])("given %s", (_, targetId) => {
    it("reads nothing", () => {
      expect(readAnswerTargetId(targetId)).toBeNull();
    });
  });
});
