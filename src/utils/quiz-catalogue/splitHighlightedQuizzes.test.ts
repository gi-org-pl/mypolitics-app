import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { splitHighlightedQuizzes } from "./splitHighlightedQuizzes";

const FIRST = createCatalogueQuiz({ slug: "first" });
const PRESIDENTIAL = createCatalogueQuiz({ slug: "prezydencki2025" });
const NINETIES = createCatalogueQuiz({ slug: "polskie-lata-90" });
const LAST = createCatalogueQuiz({ slug: "last" });

describe("splitHighlightedQuizzes()", () => {
  describe("given a list with the highlighted quizzes", () => {
    it("takes them out in the order of the slugs and keeps the others in order", () => {
      expect(
        splitHighlightedQuizzes(
          [FIRST, NINETIES, PRESIDENTIAL, LAST],
          ["prezydencki2025", "polskie-lata-90"],
        ),
      ).toEqual({
        highlighted: [PRESIDENTIAL, NINETIES],
        others: [FIRST, LAST],
      });
    });
  });

  describe("given a slug that no quiz of the list has", () => {
    it("skips it", () => {
      expect(
        splitHighlightedQuizzes([FIRST, LAST], ["prezydencki2025"]),
      ).toEqual({ highlighted: [], others: [FIRST, LAST] });
    });
  });
});
