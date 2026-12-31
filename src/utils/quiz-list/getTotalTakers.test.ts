import { describe, expect, it } from "vitest";

import { LEGACY_QUIZ_TAKERS } from "@/constants/legacy-quiz-takers";

import { getTotalTakers } from "./getTotalTakers";

describe("getTotalTakers()", () => {
  describe("given a quiz solved on the old site", () => {
    it.each(Object.entries(LEGACY_QUIZ_TAKERS))(
      "adds those solutions to the ones the API counts (%s)",
      (slug, earlierTakers) => {
        expect(getTotalTakers(slug, 5)).toBe(earlierTakers + 5);
        expect(getTotalTakers(slug)).toBe(earlierTakers);
      },
    );
  });

  describe("given any other quiz", () => {
    it.each(["qt-2025", "prezydencki2025", "constructor"])(
      "is what the API counts (%s)",
      (slug) => {
        expect(getTotalTakers(slug, 5)).toBe(5);
        expect(getTotalTakers(slug)).toBeUndefined();
      },
    );
  });
});
