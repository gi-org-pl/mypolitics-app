import { describe, expect, it } from "vitest";

import { getAnswerWeight } from "./getAnswerWeight";

describe("getAnswerWeight()", () => {
  describe("given an answer with its own weight", () => {
    it("returns it, also outside the presets", () => {
      expect(getAnswerWeight({ config: [{ key: "weight", value: 6 }] })).toBe(
        6,
      );
    });
  });

  describe("given a scale answer without its own weight", () => {
    it("returns the default weight of its step", () => {
      expect(
        getAnswerWeight({ config: [{ key: "step", value: "agree_strongly" }] }),
      ).toBe(2);
      expect(
        getAnswerWeight({ config: [{ key: "step", value: "agree" }] }),
      ).toBe(1);
    });
  });

  describe("given a custom answer without its own weight", () => {
    it("returns 1", () => {
      expect(getAnswerWeight({ config: [] })).toBe(1);
    });
  });

  describe("given a stored weight that is not a positive number", () => {
    it("ignores it", () => {
      expect(getAnswerWeight({ config: [{ key: "weight", value: 0 }] })).toBe(
        1,
      );
    });
  });
});
