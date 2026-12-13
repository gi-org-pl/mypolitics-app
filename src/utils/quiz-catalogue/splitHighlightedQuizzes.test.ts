import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { splitHighlightedQuizzes } from "./splitHighlightedQuizzes";

const FIRST = createCatalogueQuiz({ slug: "first" });
const PRESIDENTIAL = createCatalogueQuiz({ slug: "prezydencki2025" });
const NINETIES = createCatalogueQuiz({ slug: "polskie-lata-90" });
const LAST = createCatalogueQuiz({ slug: "last" });

describe("splitHighlightedQuizzes()", () => {
  describe("given a list with the highlighted quizzes", () => {
    it("takes them out in the order of the highlighted list and keeps the others in order", () => {
      expect(
        splitHighlightedQuizzes(
          [FIRST, NINETIES, PRESIDENTIAL, LAST],
          [PRESIDENTIAL, NINETIES],
        ),
      ).toEqual({
        highlighted: [PRESIDENTIAL, NINETIES],
        others: [FIRST, LAST],
      });
    });
  });

  describe("given a highlighted quiz that the list does not have", () => {
    it("skips it", () => {
      expect(splitHighlightedQuizzes([FIRST, LAST], [PRESIDENTIAL])).toEqual({
        highlighted: [],
        others: [FIRST, LAST],
      });
    });
  });
});
