import { describe, expect, it } from "vitest";

import { getAnswerTargetId } from "./getAnswerTargetId";

describe("getAnswerTargetId()", () => {
  describe("given a question and one of its answers", () => {
    it("names the answer's drop target", () => {
      expect(getAnswerTargetId("q1", "a2")).toBe("answer:q1:a2");
    });
  });
});
