import { describe, expect, it } from "vitest";

import { findRepeatedSteps } from "./findRepeatedSteps";

const answer = (id: string, step: string | null) => ({
  id,
  text: id,
  step,
  weight: 1,
});

describe("findRepeatedSteps()", () => {
  describe("given two answers with the same step", () => {
    it("flags the second one only", () => {
      expect([
        ...findRepeatedSteps([
          answer("a1", "agree"),
          answer("a2", "disagree"),
          answer("a3", "agree"),
          answer("a4", "agree"),
        ]),
      ]).toEqual(["a3", "a4"]);
    });
  });

  describe("given custom answers", () => {
    it("never flags them", () => {
      expect(
        findRepeatedSteps([answer("a1", null), answer("a2", null)]).size,
      ).toBe(0);
    });
  });
});
