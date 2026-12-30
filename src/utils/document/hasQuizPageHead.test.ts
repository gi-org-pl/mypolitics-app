import { describe, expect, it } from "vitest";

import { hasQuizPageHead } from "./hasQuizPageHead";

describe("hasQuizPageHead()", () => {
  describe("given a quiz with a page head of its own", () => {
    it("says its meta names it, in any letter case", () => {
      expect(hasQuizPageHead("prezydencki2025")).toBe(true);
      expect(hasQuizPageHead("Prezydencki2025")).toBe(true);
    });
  });

  describe("given any other quiz", () => {
    it("says the page has to name it", () => {
      expect(hasQuizPageHead("kraje-starozytne")).toBe(false);
    });
  });

  describe("given no slug", () => {
    it("says the page has to name it", () => {
      expect(hasQuizPageHead(undefined)).toBe(false);
    });
  });
});
