import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { removeLanguage } from "./removeLanguage";

const english = { key: "name", lang: "en", value: "English" };

const createBilingualDraft = (): QuizDraft => {
  const draft = createTestDraft();
  const question = draft.questions[0];

  return {
    ...draft,
    languages: { default: "pl", supported: ["pl", "en"] },
    copies: [...draft.copies, { key: "title", lang: "en", value: "City" }],
    orientations: draft.orientations.map((item) => ({
      ...item,
      copies: [...item.copies, english],
    })),
    categories: draft.categories.map((item) => ({
      ...item,
      copies: [...item.copies, english],
    })),
    axes: draft.axes.map((item) => ({
      ...item,
      copies: [...item.copies, english],
    })),
    questions: [
      {
        ...question,
        copies: [...question.copies, { key: "text", lang: "en", value: "Q" }],
        answers: question.answers.map((answer) => ({
          ...answer,
          copies: [...answer.copies, { key: "text", lang: "en", value: "A" }],
        })),
      },
    ],
    resultModules: [
      {
        ...draft.resultModules[0],
        values: [
          { key: "title", value: { pl: "Wynik", en: "Result" } },
          { key: "limit", value: 3 },
        ],
      },
    ],
  };
};

describe("removeLanguage()", () => {
  describe("given a language other than the default one", () => {
    it("removes it with every text written in it", () => {
      const draft = removeLanguage(createBilingualDraft(), "en");

      expect(draft.languages).toEqual({ default: "pl", supported: ["pl"] });
      expect(JSON.stringify(draft)).not.toContain('"lang":"en"');
      expect(draft.copies).toEqual(createTestDraft().copies);
      expect(draft.orientations).toEqual(createTestDraft().orientations);
      expect(draft.categories).toEqual(createTestDraft().categories);
      expect(draft.axes).toEqual(createTestDraft().axes);
      expect(draft.questions).toEqual(createTestDraft().questions);
      expect(draft.resultModules[0].values).toEqual([
        { key: "title", value: { pl: "Wynik" } },
        { key: "limit", value: 3 },
      ]);
    });
  });

  describe("given the default language", () => {
    it("changes nothing", () => {
      const draft = createBilingualDraft();

      expect(removeLanguage(draft, "pl")).toBe(draft);
    });
  });

  describe("given a language the quiz does not have", () => {
    it("changes nothing", () => {
      const draft = createBilingualDraft();

      expect(removeLanguage(draft, "uk")).toBe(draft);
    });
  });
});
