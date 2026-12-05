import { describe, expect, it } from "vitest";

import { findQuizSlug } from "@/utils/survey/findQuizSlug";

import { FEATURED_QUIZ, HOME_QUIZZES } from "./home";

describe("FEATURED_QUIZ", () => {
  it("is a quiz the app has a page for, so the first card of home leads to one", () => {
    expect(findQuizSlug(FEATURED_QUIZ.id)).toBe("mypolitics");
  });
});

describe("HOME_QUIZZES", () => {
  it("names each quiz by a slug: lowercase words joined by hyphens", () => {
    for (const quiz of HOME_QUIZZES) {
      expect(quiz.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });
});
