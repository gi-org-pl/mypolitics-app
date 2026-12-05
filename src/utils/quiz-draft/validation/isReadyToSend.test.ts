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
