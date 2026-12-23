import { describe, expect, it } from "vitest";

import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { toListedQuizPage } from "./toListedQuizPage";

const QUIZ = {
  ...getPreparedQuizEntries()[0],
  slug: "new-quiz",
  name: "Nowy  quiz ",
};

describe("toListedQuizPage()", () => {
  describe("given a quiz with a description", () => {
    it("gives its name and its description as one line of plain text", () => {
      expect(
        toListedQuizPage({
          ...QUIZ,
          description: "Quiz o **wodzie**.\n\nDla  mieszkańców.",
        }),
      ).toEqual({
        slug: "new-quiz",
        name: "Nowy quiz",
        description: "Quiz o wodzie. Dla mieszkańców.",
      });
    });

    it("shortens a long one to what a search result shows", () => {
      const { description } = toListedQuizPage({
        ...QUIZ,
        description: "słowo ".repeat(60),
      });

      expect(description).toMatch(/^(słowo )+słowo…$/);
      expect(description.length).toBeLessThanOrEqual(160);
    });
  });

  describe("given a quiz of the home page without one", () => {
    it("describes it as the home page does", () => {
      const { description } = toListedQuizPage({
        ...QUIZ,
        slug: "filozoficzny",
        description: undefined,
      });

      expect(description).toMatch(/^Stoik, hedonista czy pragmatyk\? /);
    });
  });

  describe("given any other quiz without one", () => {
    it.each([undefined, " "])("names the quiz in a sentence (%j)", (text) => {
      const { description } = toListedQuizPage({ ...QUIZ, description: text });

      expect(description).toBe(
        "Rozwiąż quiz „Nowy quiz” na myPolitics i zobacz swój wynik.",
      );
    });
  });
});
