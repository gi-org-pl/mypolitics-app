import { describe, expect, it } from "vitest";

import { isAppQuizSlug } from "./isAppQuizSlug";

describe("isAppQuizSlug()", () => {
  describe("given the slug of a quiz with a project in the app", () => {
    it("is one of the app's own, in any letter case", () => {
      expect(isAppQuizSlug("mypolitics")).toBe(true);
      expect(isAppQuizSlug("Prezydencki2025")).toBe(true);
    });
  });

  describe("given the slug of a quiz of the temporary quiz data", () => {
    it("is one of the app's own", () => {
      expect(isAppQuizSlug("test-meskosci")).toBe(true);
    });
  });

  describe("given the slug of a quiz of the home page", () => {
    it("is one of the app's own", () => {
      expect(isAppQuizSlug("orientacja-seksualna")).toBe(true);
    });
  });

  describe("given any other slug", () => {
    it("is free for a community quiz", () => {
      expect(isAppQuizSlug("jak-oszczedzac-wode")).toBe(false);
    });
  });
});
