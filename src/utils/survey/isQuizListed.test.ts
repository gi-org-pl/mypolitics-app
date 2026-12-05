import { describe, expect, it } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/survey";

import { isQuizListed } from "./isQuizListed";

describe("isQuizListed()", () => {
  describe("given a quiz the app knows", () => {
    it("returns true, whatever the letter case", () => {
      for (const slug of Object.keys(QUIZ_PROJECT_IDS)) {
        expect(isQuizListed(slug)).toBe(true);
        expect(isQuizListed(slug.toUpperCase())).toBe(true);
      }
    });
  });

  describe("given a quiz the app does not know", () => {
    it("returns false", () => {
      expect(isQuizListed("nie-ma-takiego-quizu")).toBe(false);
    });
  });
});
