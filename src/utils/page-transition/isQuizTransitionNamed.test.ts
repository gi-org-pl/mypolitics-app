import { describe, expect, it } from "vitest";

import { isQuizTransitionNamed } from "./isQuizTransitionNamed";

const SLUG = "mypolitics";
const LANDING = "/quizzes/mypolitics";

describe("isQuizTransitionNamed()", () => {
  describe("given a list giving way to the landing page of the quiz", () => {
    const paths = { current: "/", next: LANDING };

    it("names the card and the band", () => {
      expect(isQuizTransitionNamed(SLUG, "card", paths)).toBe(true);
      expect(isQuizTransitionNamed(SLUG, "landing", paths)).toBe(true);
    });

    it("leaves out the card of another quiz", () => {
      expect(isQuizTransitionNamed("8values", "card", paths)).toBe(false);
    });
  });

  describe("given the landing page giving way back to a list", () => {
    const paths = { current: LANDING, next: "/quizzes" };

    it("names the card and the band", () => {
      expect(isQuizTransitionNamed(SLUG, "card", paths)).toBe(true);
      expect(isQuizTransitionNamed(SLUG, "landing", paths)).toBe(true);
    });
  });

  describe("given the landing page giving way to its questionnaire", () => {
    it("names the band only", () => {
      const paths = { current: LANDING, next: "/surveys/mypolitics" };

      expect(isQuizTransitionNamed(SLUG, "landing", paths)).toBe(true);
    });
  });

  describe("given the landing page giving way to another one", () => {
    const paths = { current: LANDING, next: "/quizzes/8values" };

    it("names the band leaving but not a card of the quiz leaving", () => {
      expect(isQuizTransitionNamed(SLUG, "landing", paths)).toBe(true);
      expect(isQuizTransitionNamed(SLUG, "card", paths)).toBe(false);
    });

    it("names the card of the quiz coming", () => {
      expect(isQuizTransitionNamed("8values", "card", paths)).toBe(true);
    });
  });

  describe("given an address in another letter case", () => {
    it("names the picture all the same", () => {
      expect(
        isQuizTransitionNamed(SLUG, "card", {
          current: "/",
          next: "/quizzes/MyPolitics",
        }),
      ).toBe(true);
    });
  });

  describe("given views of neither the card nor the band", () => {
    it("names nothing", () => {
      const paths = { current: "/", next: "/quizzes" };

      expect(isQuizTransitionNamed(SLUG, "card", paths)).toBe(false);
      expect(isQuizTransitionNamed(SLUG, "landing", paths)).toBe(false);
    });
  });
});
