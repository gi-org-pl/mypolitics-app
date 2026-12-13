import { describe, expect, it } from "vitest";

import { isReadyToSend } from "./isReadyToSend";

describe("isReadyToSend()", () => {
  describe("given no issues or only warnings", () => {
    it("is ready", () => {
      expect(isReadyToSend([])).toBe(true);
      expect(
        isReadyToSend([{ code: "limit.axes", tab: "basics", blocking: false }]),
      ).toBe(true);
    });
  });

  describe("given an unmatched question", () => {
    it("is ready - the API takes a question no answer of which counts", () => {
      expect(
        isReadyToSend([
          {
            code: "question.unmatched",
            tab: "questions",
            entityId: "q1",
            blocking: false,
          },
        ]),
      ).toBe(true);
    });
  });

  describe("given a blocking issue", () => {
    it("is not ready", () => {
      expect(
        isReadyToSend([
          { code: "answer.text", tab: "questions", blocking: true },
        ]),
      ).toBe(false);
    });
  });
});
