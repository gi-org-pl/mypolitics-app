import { describe, expect, it } from "vitest";

import { QUIZ_LANDING_LOGOS } from "@/constants/quiz-landing";

import { getQuizLogo } from "./getQuizLogo";

describe("getQuizLogo()", () => {
  describe("given a quiz with a logo", () => {
    it("returns the logo whatever the letter case of the slug", () => {
      expect(getQuizLogo("wyborczy-2023")).toBe(
        QUIZ_LANDING_LOGOS["wyborczy-2023"],
      );
      expect(getQuizLogo("Wyborczy-2023")).toBe(
        QUIZ_LANDING_LOGOS["wyborczy-2023"],
      );
    });
  });

  describe("given a quiz without a logo", () => {
    it("returns nothing", () => {
      expect(getQuizLogo("mypolitics")).toBeUndefined();
      expect(getQuizLogo("constructor")).toBeUndefined();
    });
  });
});
