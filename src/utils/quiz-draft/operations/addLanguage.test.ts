import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { addLanguage } from "./addLanguage";

describe("addLanguage()", () => {
  describe("given a language the quiz does not have", () => {
    it("adds it after the others and keeps the default", () => {
      expect(addLanguage(createTestDraft(), "en").languages).toEqual({
        default: "pl",
        supported: ["pl", "en"],
      });
    });
  });

  describe("given a language the quiz has", () => {
    it("changes nothing", () => {
      const draft = createTestDraft();

      expect(addLanguage(draft, "pl")).toBe(draft);
    });
  });
});
