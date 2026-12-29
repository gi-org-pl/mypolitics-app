import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import type { QuizText } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { createMessage } from "@/utils/vitest/createMessage";

import { matchesQuizFilters } from "./matchesQuizFilters";

const translate = (text: QuizText) =>
  typeof text === "string" ? text : (text.message ?? "");

const QUIZ = createCatalogueQuiz({
  name: "Polskie Lata 90.",
  description: createMessage("Wróć do czasów transformacji!"),
  category: "social",
  resultKinds: ["ideology", "party"],
  tags: ["history", "world"],
  minutes: 8,
});

const matches = (filters: Partial<typeof DEFAULT_QUIZ_FILTERS>) =>
  matchesQuizFilters(QUIZ, { ...DEFAULT_QUIZ_FILTERS, ...filters }, translate);

describe("matchesQuizFilters()", () => {
  describe("given nothing narrowed", () => {
    it("matches", () => {
      expect(matches({})).toBe(true);
    });
  });

  describe("given a search", () => {
    it("matches a part of the name in any letter case", () => {
      expect(matches({ query: " LATA " })).toBe(true);
    });

    it("matches a part of the description", () => {
      expect(matches({ query: "transformacji" })).toBe(true);
    });

    it("does not match a text the quiz does not have", () => {
      expect(matches({ query: "kompas" })).toBe(false);
    });
  });

  describe("given a category", () => {
    it("matches the quiz's own category only", () => {
      expect(matches({ category: "social" })).toBe(true);
      expect(matches({ category: "electoral" })).toBe(false);
    });
  });

  describe("given result kinds", () => {
    it("matches when the quiz tells one of them", () => {
      expect(matches({ resultKinds: ["identity", "party"] })).toBe(true);
      expect(matches({ resultKinds: ["candidate"] })).toBe(false);
    });
  });

  describe("given tags", () => {
    it("matches when the quiz has one of them", () => {
      expect(matches({ tags: ["elections", "history"] })).toBe(true);
      expect(matches({ tags: ["elections", "politics"] })).toBe(false);
    });
  });

  describe("given lengths", () => {
    it("matches when the quiz takes one of them", () => {
      expect(matches({ lengths: ["short", "long"] })).toBe(true);
      expect(matches({ lengths: ["medium"] })).toBe(false);
    });

    it("does not match a quiz whose time is not known", () => {
      expect(
        matchesQuizFilters(
          createCatalogueQuiz({ minutes: undefined }),
          { ...DEFAULT_QUIZ_FILTERS, lengths: ["short"] },
          translate,
        ),
      ).toBe(false);
    });
  });

  describe("given a quiz without a description", () => {
    it("matches by the name alone", () => {
      const quiz = createCatalogueQuiz({ name: "Filozoficzny" });

      expect(
        matchesQuizFilters(
          quiz,
          { ...DEFAULT_QUIZ_FILTERS, query: "filo" },
          translate,
        ),
      ).toBe(true);
      expect(
        matchesQuizFilters(
          quiz,
          { ...DEFAULT_QUIZ_FILTERS, query: "lata" },
          translate,
        ),
      ).toBe(false);
    });
  });
});
