import { describe, expect, it } from "vitest";

import { EDU_QUIZZES } from "./edu";
import { HOME_FEATURED_QUIZ_SLUG } from "./home";
import { QUIZ_CATALOGUE } from "./quiz-catalogue";
import { QUIZ_CATALOGUE_DATA } from "./quiz-catalogue-data";
import { QUIZ_SPECIAL_TAGS, QUIZ_TAGS } from "./quiz-tags";

const findQuiz = (slug: string) =>
  QUIZ_CATALOGUE.find((quiz) => quiz.slug === slug);

describe("QUIZ_CATALOGUE", () => {
  describe("given every quiz of the catalogue", () => {
    it("lists each quiz once", () => {
      const slugs = QUIZ_CATALOGUE.map(({ slug }) => slug);

      expect(new Set(slugs).size).toBe(slugs.length);
    });

    // The data holds the quizzes of the educational section too, which the
    // catalogue never lists.
    it("lists exactly the quizzes read from their data, but those of the educational section", () => {
      const eduSlugs = [...EDU_QUIZZES.programme, ...EDU_QUIZZES.partners].map(
        ({ slug }) => slug,
      );

      expect(QUIZ_CATALOGUE.map(({ slug }) => slug).sort()).toEqual(
        Object.keys(QUIZ_CATALOGUE_DATA)
          .filter((slug) => !eduSlugs.includes(slug))
          .sort(),
      );
    });
  });

  describe("given the tags of the quizzes", () => {
    it("gives every quiz at least one tag of the dictionary, once each", () => {
      for (const quiz of QUIZ_CATALOGUE) {
        expect(quiz.tags.length).toBeGreaterThan(0);
        expect(new Set(quiz.tags).size).toBe(quiz.tags.length);
        for (const tag of quiz.tags) expect(QUIZ_TAGS).toHaveProperty([tag]);
      }
    });
  });

  describe("given the special tags of the quizzes", () => {
    it("features the presidential quiz and the Polish 90s quiz, in this order", () => {
      expect(
        QUIZ_CATALOGUE.filter((quiz) =>
          quiz.specialTags?.includes("featured"),
        ).map(({ slug }) => slug),
      ).toEqual(["prezydencki2025", "polskie-lata-90"]);
    });

    it("lists every quiz", () => {
      expect(
        QUIZ_CATALOGUE.filter(
          (quiz) => !quiz.specialTags?.includes("listing"),
        ).map(({ slug }) => slug),
      ).toEqual([]);
    });

    it("puts one quiz in the hero, the one the home page shows", () => {
      expect(
        QUIZ_CATALOGUE.filter((quiz) => quiz.specialTags?.includes("hero")).map(
          ({ slug }) => slug,
        ),
      ).toEqual([HOME_FEATURED_QUIZ_SLUG]);
    });

    it("uses only special tags of the dictionary, once each", () => {
      for (const quiz of QUIZ_CATALOGUE) {
        const specialTags = quiz.specialTags ?? [];

        expect(new Set(specialTags).size).toBe(specialTags.length);
        for (const tag of specialTags) {
          expect(QUIZ_SPECIAL_TAGS).toHaveProperty([tag]);
        }
      }
    });
  });

  describe("given the presidential quiz", () => {
    it("tells about candidates and draws its candidates", () => {
      const quiz = findQuiz("prezydencki2025");

      expect(quiz?.resultKinds).toEqual(["candidate"]);
      expect(quiz?.orientations[0]?.name).toBe("Maciej Maciak");
    });
  });

  describe("given a quiz that is not in the API", () => {
    it("takes the takers the app knows for it and its own data", () => {
      const quiz = findQuiz("polskie-lata-90");

      expect(quiz?.takers).toBe(25_000);
      expect(quiz?.questionCount).toBe(75);
    });
  });
});
