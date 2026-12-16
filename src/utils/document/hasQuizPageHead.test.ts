import { describe, expect, it } from "vitest";

import { hasQuizPageHead } from "./hasQuizPageHead";

describe("hasQuizPageHead()", () => {
  describe("given a quiz with a page head of its own", () => {
    it("says its meta names it, in any letter case", () => {
      expect(hasQuizPageHead("prezydencki2025")).toBe(true);
      expect(hasQuizPageHead("Prezydencki2025")).toBe(true);
    });
  });

  describe("given a quiz of the home page with a description", () => {
    it("says its meta names it", () => {
      expect(hasQuizPageHead("kraje-starozytne")).toBe(true);
    });
  });

  describe("given a quiz only the list of all quizzes shows", () => {
    it("says the page has to name it", () => {
      expect(hasQuizPageHead("test-meskosci")).toBe(false);
    });
  });

  describe("given no slug", () => {
    it("says the page has to name it", () => {
      expect(hasQuizPageHead(undefined)).toBe(false);
    });
  });
});
