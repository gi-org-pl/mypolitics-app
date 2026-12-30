import { describe, expect, it } from "vitest";

import { LEGACY_QUIZ_TAKERS } from "@/constants/legacy-quiz-takers";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { withQuizRanking } from "./withQuizRanking";

const NOW = Date.parse("2026-12-30T12:00:00.000Z");
const TODAY = "2026-12-30T08:00:00.000Z";

const rank = (facts: Partial<Omit<QuizListEntry, "name">>) =>
  withQuizRanking(
    {
      ...createCatalogueQuiz({ slug: "new-quiz", takers: 0 }),
      surveyId: "id",
      hasDetails: true,
      ...facts,
    },
    NOW,
  );

describe("withQuizRanking()", () => {
  describe("given a quiz published today", () => {
    it("adds its score and its completions and changes nothing else", () => {
      const { ranking, ...quiz } = rank({ publishedAt: TODAY });

      expect(ranking).toEqual({ score: 49, completions: 0 });
      expect(quiz).toMatchObject({ slug: "new-quiz", publishedAt: TODAY });
    });
  });

  describe("given a quiz the old site counted, moved to the API today", () => {
    it.each(Object.entries(LEGACY_QUIZ_TAKERS))(
      "does not count it as new (%s)",
      (slug, takers) => {
        expect(rank({ slug, takers, publishedAt: TODAY }).ranking).toEqual({
          score: 69,
          completions: takers,
        });
      },
    );
  });

  describe("given a new version of an established quiz", () => {
    it("adds no more than the weight of the recency", () => {
      const facts = { slug: "qt-2025", takers: 405_312 };

      expect(
        rank({ ...facts, publishedAt: "2025-03-01T22:25:03.037Z" }).ranking
          ?.score,
      ).toBe(69);
      expect(rank({ ...facts, publishedAt: TODAY }).ranking?.score).toBe(79);
    });
  });

  describe("given a completion rate and a rating from the API", () => {
    it("scores the quiz by them", () => {
      expect(
        rank({ takers: 700, completionRate: 0.7, rating: 8.5 }).ranking?.score,
      ).toBe(67.5);
    });
  });

  describe("given a quiz the administrators put forward", () => {
    it("boosts it", () => {
      expect(rank({ takers: 1000, specialTags: ["hero"] }).ranking?.score).toBe(
        103.5,
      );
    });
  });

  describe("given a quiz whose completions are not known", () => {
    it("counts none", () => {
      expect(rank({ takers: undefined }).ranking).toEqual({
        score: 39,
        completions: 0,
      });
    });
  });
});
