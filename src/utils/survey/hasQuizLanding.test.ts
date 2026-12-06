import { describe, expect, it } from "vitest";

import { hasQuizLanding } from "./hasQuizLanding";

describe("hasQuizLanding()", () => {
  describe("given a quiz of the API or of the home page", () => {
    it("returns true", () => {
      expect(hasQuizLanding("prezydencki2025")).toBe(true);
      expect(hasQuizLanding("filozoficzny")).toBe(true);
      expect(hasQuizLanding("MyPolitics")).toBe(true);
    });
  });

  describe("given any other slug", () => {
    it("returns false", () => {
      expect(hasQuizLanding("nie-ma-takiego-quizu")).toBe(false);
    });
  });
});
