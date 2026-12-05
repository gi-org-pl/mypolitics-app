import { describe, expect, it } from "vitest";

import { isCustomAnswer } from "./isCustomAnswer";

describe("isCustomAnswer()", () => {
  describe("given an answer with a step of the scale", () => {
    it("is not custom", () => {
      expect(
        isCustomAnswer({ config: [{ key: "step", value: "disagree" }] }),
      ).toBe(false);
    });
  });

  describe("given an answer without a step", () => {
    it("is custom", () => {
      expect(isCustomAnswer({ config: [] })).toBe(true);
    });
  });

  describe("given an answer with a step the scale does not have", () => {
    it("is custom - there is no neutral step", () => {
      expect(
        isCustomAnswer({ config: [{ key: "step", value: "neutral" }] }),
      ).toBe(true);
    });
  });
});
