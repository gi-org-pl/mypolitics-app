import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { sortChoicesByScore } from "./sortChoicesByScore";

const choice = (id: string, score?: number) => ({
  orientation: createOrientation(id),
  score,
  coverage: { answered: 1, total: 1, share: 1 },
});

describe("sortChoicesByScore()", () => {
  describe("given choices", () => {
    it("puts the closest first, those without a score last, equal ones in order", () => {
      const choices = [
        choice("a", 40),
        choice("b"),
        choice("c", 80),
        choice("d", 40),
      ];

      expect(
        sortChoicesByScore(choices).map(({ orientation }) => orientation.id),
      ).toEqual(["c", "a", "d", "b"]);
      expect(choices[0].orientation.id).toBe("a");
    });
  });
});
