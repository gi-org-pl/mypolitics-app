import { describe, expect, it } from "vitest";

import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { getPreparedQuizEntries } from "./getPreparedQuizEntries.fixtures";

describe("getPreparedQuizEntries()", () => {
  describe("given the prepared list", () => {
    it("holds the quizzes of the listing and of the educational section", () => {
      const quizzes = getPreparedQuizEntries();
      const listed = quizzes.filter((quiz) =>
        quiz.specialTags?.includes("listing"),
      );

      expect(listed).toHaveLength(QUIZ_CATALOGUE.length);
      expect(quizzes).toHaveLength(QUIZ_CATALOGUE.length + 10);
    });
  });
});
