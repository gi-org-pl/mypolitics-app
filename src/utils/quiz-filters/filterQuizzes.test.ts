import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import type { QuizText } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { filterQuizzes } from "./filterQuizzes";

const translate = (text: QuizText) =>
  typeof text === "string" ? text : (text.message ?? "");

const QUIZZES = [
  createCatalogueQuiz({ slug: "a", name: "Polskie Lata 90.", takers: 10 }),
  createCatalogueQuiz({
    slug: "b",
    name: "Kraje starożytne",
    takers: 30,
    minutes: 5,
  }),
  createCatalogueQuiz({ slug: "c", name: "Lata 20.", takers: 20 }),
];

const slugs = (filters: Partial<typeof DEFAULT_QUIZ_FILTERS>) =>
  filterQuizzes(
    QUIZZES,
    { ...DEFAULT_QUIZ_FILTERS, ...filters },
    translate,
  ).map(({ slug }) => slug);

describe("filterQuizzes()", () => {
  describe("given nothing narrowed", () => {
    it("gives every quiz in the recommended order", () => {
      expect(slugs({})).toEqual(["b", "c", "a"]);
    });
  });

  describe("given a search", () => {
    it("gives the matching quizzes in the order chosen", () => {
      expect(slugs({ query: "lata" })).toEqual(["c", "a"]);
    });
  });

  describe("given another order", () => {
    it("sorts the matching quizzes by it", () => {
      expect(slugs({ sort: "shortest" })[0]).toBe("b");
    });
  });

  describe("given filters nothing matches", () => {
    it("gives no quiz", () => {
      expect(slugs({ query: "kompas" })).toEqual([]);
    });
  });
});
