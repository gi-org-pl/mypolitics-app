import { describe, expect, it } from "vitest";

import { QUIZ_LANDING_LOGOS } from "@/constants/quiz-landing";

import { QUIZ_NAME_FALLBACK } from "../QuizLandingBandTitle/QuizLandingBandTitle.constants";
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

  describe("given a logo the quiz's own data names", () => {
    it("returns it, before the one the app keeps for the slug", () => {
      expect(
        getQuizLogo("wyborczy-2023", "https://example.test/own.svg"),
      ).toEqual({
        url: "https://example.test/own.svg",
        name: QUIZ_NAME_FALLBACK,
      });
      expect(
        getQuizLogo("mypolitics", "https://example.test/own.svg")?.url,
      ).toBe("https://example.test/own.svg");
    });
  });

  describe("given a quiz without a logo", () => {
    it("returns nothing", () => {
      expect(getQuizLogo("mypolitics")).toBeUndefined();
      expect(getQuizLogo("constructor")).toBeUndefined();
    });
  });
});
