import { describe, expect, it } from "vitest";

import { getCatalogueQuiz } from "./getCatalogueQuiz";

describe("getCatalogueQuiz()", () => {
  describe("given the slug of a quiz in any letter case", () => {
    it("finds the quiz", () => {
      expect(getCatalogueQuiz("Polskie-Lata-90")?.slug).toBe("polskie-lata-90");
    });
  });

  describe("given an unknown slug or none", () => {
    it("finds nothing", () => {
      expect(getCatalogueQuiz("nie-ma")).toBeUndefined();
      expect(getCatalogueQuiz(undefined)).toBeUndefined();
    });
  });
});
