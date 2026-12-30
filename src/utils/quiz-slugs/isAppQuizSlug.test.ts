import { describe, expect, it } from "vitest";

import { isAppQuizSlug } from "./isAppQuizSlug";

describe("isAppQuizSlug()", () => {
  describe("given the slug a quiz of the legacy app has here", () => {
    it("is one of the app's own, in any letter case", () => {
      expect(isAppQuizSlug("test-meskosci")).toBe(true);
      expect(isAppQuizSlug("2137Values")).toBe(true);
    });
  });

  describe("given any other slug", () => {
    it("is not", () => {
      expect(isAppQuizSlug("jak-oszczedzac-wode")).toBe(false);
    });
  });
});
