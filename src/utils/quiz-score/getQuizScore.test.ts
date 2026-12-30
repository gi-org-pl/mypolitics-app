import { describe, expect, it } from "vitest";

import { getQuizScore } from "./getQuizScore";

const NOW = Date.parse("2026-12-30T12:00:00.000Z");
const TODAY = "2026-12-30T08:00:00.000Z";

describe("getQuizScore()", () => {
  describe("given the examples of the product document", () => {
    it("gives a new quiz without data 49", () => {
      expect(getQuizScore({ publishedAt: TODAY }, NOW)).toBe(49);
    });

    it("gives a weak quiz 42", () => {
      expect(
        getQuizScore(
          { completions: 700, completionRate: 0.35, rating: 3.5 },
          NOW,
        ),
      ).toBe(42);
    });

    it("gives a strong quiz 67.5", () => {
      expect(
        getQuizScore(
          { completions: 700, completionRate: 0.7, rating: 8.5 },
          NOW,
        ),
      ).toBe(67.5);
    });
  });

  describe("given fewer than 50 completions", () => {
    it("takes the averages for the completion rate and the rating", () => {
      const extremes = { completionRate: 1, rating: 10 };

      expect(getQuizScore({ completions: 49, ...extremes }, NOW)).toBe(
        getQuizScore({ completions: 49 }, NOW),
      );
      expect(getQuizScore({ completions: 50, ...extremes }, NOW)).toBe(61.5);
    });
  });

  describe("given completions moved from the old site", () => {
    it("counts them in the volume, but not as standing behind the rating", () => {
      const inputs = { completions: 60_000, completionRate: 1, rating: 10 };

      expect(getQuizScore({ ...inputs, movedCompletions: 59_951 }, NOW)).toBe(
        69,
      );
      expect(getQuizScore({ ...inputs, movedCompletions: 59_950 }, NOW)).toBe(
        90,
      );
    });
  });

  describe("given more completions than the full volume", () => {
    it("adds nothing for them", () => {
      expect(getQuizScore({ completions: 750_000 }, NOW)).toBe(69);
      expect(getQuizScore({ completions: 1000 }, NOW)).toBe(69);
    });
  });

  describe("given a boost", () => {
    it("multiplies the score", () => {
      expect(getQuizScore({ completions: 1000, boost: 1.5 }, NOW)).toBe(103.5);
      expect(getQuizScore({ completions: 1000, boost: 0.5 }, NOW)).toBe(34.5);
    });
  });
});
