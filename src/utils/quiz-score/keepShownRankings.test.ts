import { describe, expect, it } from "vitest";

import type { QuizListEntry } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { keepShownRankings } from "./keepShownRankings";

const quiz = (slug: string, score?: number, takers = 0): QuizListEntry => ({
  ...createCatalogueQuiz({ slug, takers }),
  surveyId: slug,
  hasDetails: true,
  ...(score === undefined ? {} : { ranking: { score, completions: takers } }),
});

describe("keepShownRankings()", () => {
  describe("given a page that shows quizzes", () => {
    it("keeps the places of those and takes everything else as read", () => {
      const [shown, added] = keepShownRankings(
        [quiz("shown", 70, 20), quiz("added", 60, 5)],
        [quiz("shown", 50, 10), quiz("gone", 40)],
      );

      expect(shown).toMatchObject({
        takers: 20,
        ranking: { score: 50, completions: 10 },
      });
      expect(added.ranking).toEqual({ score: 60, completions: 5 });
    });

    it("takes the place as read for a quiz shown without one", () => {
      const [shown] = keepShownRankings([quiz("shown", 70)], [quiz("shown")]);

      expect(shown.ranking?.score).toBe(70);
    });
  });

  describe("given a page that shows none yet", () => {
    it("is the list as read", () => {
      const read = [quiz("a", 1)];

      expect(keepShownRankings(read, undefined)).toBe(read);
    });
  });
});
