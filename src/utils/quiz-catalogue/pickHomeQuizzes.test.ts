import { describe, expect, it } from "vitest";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizSpecialTag } from "@/types/quiz-tags";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { pickHomeQuizzes } from "./pickHomeQuizzes";

const quiz = (slug: string, takers: number, ...specialTags: QuizSpecialTag[]) =>
  createCatalogueQuiz({ slug, takers, specialTags });

const getSlugs = (quizzes: readonly QuizCatalogueEntry[]) =>
  quizzes.map(({ slug }) => slug);

const pickSlugs = (quizzes: readonly QuizCatalogueEntry[]) => {
  const home = pickHomeQuizzes(quizzes);

  return {
    hero: home.hero?.slug,
    highlighted: getSlugs(home.highlighted),
    others: getSlugs(home.others),
    listing: getSlugs(home.listing),
  };
};

describe("pickHomeQuizzes()", () => {
  describe("given quizzes of every place", () => {
    it("shows each once, the most popular first, and keeps the whole listing for a search", () => {
      expect(
        pickSlugs([
          quiz("small", 1, "listing"),
          quiz("hero", 5, "listing", "hero"),
          quiz("less", 2, "listing", "featured"),
          quiz("more", 3, "listing", "featured"),
          quiz("big", 4, "listing"),
          quiz("edu", 9, "edu-partner"),
        ]),
      ).toEqual({
        hero: "hero",
        highlighted: ["more", "less"],
        others: ["big", "small"],
        listing: ["hero", "big", "more", "less", "small"],
      });
    });
  });

  describe("given quizzes with scores", () => {
    it("orders the list by them and leaves the places on top to the most popular", () => {
      const ranked = (
        slug: string,
        takers: number,
        score: number,
        ...specialTags: QuizSpecialTag[]
      ) => ({
        ...quiz(slug, takers, "listing", ...specialTags),
        ranking: { score, completions: takers },
      });

      expect(
        pickSlugs([
          ranked("old", 900, 69),
          ranked("rising", 800, 75),
          ranked("hero", 2, 10, "hero"),
          ranked("other-hero", 1, 90, "hero"),
          ranked("featured", 4, 20, "featured"),
          ranked("other-featured", 3, 80, "featured"),
        ]),
      ).toEqual({
        hero: "hero",
        highlighted: ["featured", "other-featured"],
        others: ["other-hero", "rising", "old"],
        listing: [
          "other-hero",
          "other-featured",
          "rising",
          "old",
          "featured",
          "hero",
        ],
      });
    });
  });

  describe("given several quizzes tagged for the hero", () => {
    it("takes the most popular one and lists the others", () => {
      expect(
        pickSlugs([
          quiz("first", 1, "listing", "hero"),
          quiz("second", 2, "listing", "hero"),
        ]),
      ).toMatchObject({ hero: "second", others: ["first"] });
    });
  });

  describe("given no quiz tagged for the hero", () => {
    it("leaves the hero without a quiz, whatever quizzes there are", () => {
      expect(
        pickSlugs([quiz("other", 2, "listing"), quiz("qt-2025", 1, "listing")]),
      ).toMatchObject({ hero: undefined, others: ["other", "qt-2025"] });
    });
  });

  describe("given quizzes put forward that are not in the listing", () => {
    it("shows them in their places alone", () => {
      expect(
        pickSlugs([quiz("only", 1, "featured"), quiz("top", 1, "hero")]),
      ).toEqual({
        hero: "top",
        highlighted: ["only"],
        others: [],
        listing: [],
      });
    });
  });

  describe("given no quizzes", () => {
    it("has nothing to show", () => {
      expect(pickSlugs([])).toEqual({
        hero: undefined,
        highlighted: [],
        others: [],
        listing: [],
      });
    });
  });
});
