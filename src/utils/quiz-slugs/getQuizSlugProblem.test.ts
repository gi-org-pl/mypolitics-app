import { describe, expect, it } from "vitest";

import { getQuizSlugProblem } from "./getQuizSlugProblem";

describe("getQuizSlugProblem()", () => {
  describe("given a slug the API takes", () => {
    it("finds nothing", () => {
      expect(getQuizSlugProblem("jak-oszczedzac-wode", [])).toBeUndefined();
      expect(getQuizSlugProblem("2137", ["inny"])).toBeUndefined();
      expect(getQuizSlugProblem("a".repeat(100), [])).toBeUndefined();
    });
  });

  describe("given nothing", () => {
    it("is empty", () => {
      expect(getQuizSlugProblem("", [])).toBe("empty");
    });
  });

  describe("given a slug longer than the API takes", () => {
    it("is too long", () => {
      expect(getQuizSlugProblem("a".repeat(101), [])).toBe("too-long");
    });
  });

  describe("given characters or hyphens the API refuses", () => {
    it("is not in the format", () => {
      for (const slug of [
        "Duze",
        "z-ł",
        "dwa--myslniki",
        "-poczatek",
        "koniec-",
        "spacja w srodku",
        "pod_kreslenie",
      ]) {
        expect(getQuizSlugProblem(slug, [])).toBe("format");
      }
    });
  });

  describe("given an address of the old site, which redirects", () => {
    it.each(["wyborczy2023", "warszawski2024", "initialize"])(
      "is reserved: %s",
      (slug) => {
        expect(getQuizSlugProblem(slug, [])).toBe("reserved");
      },
    );
  });

  describe("given a word of the API's own addresses or an identifier", () => {
    it("is reserved", () => {
      expect(getQuizSlugProblem("all", [])).toBe("reserved");
      expect(getQuizSlugProblem("review-queue", [])).toBe("reserved");
      expect(getQuizSlugProblem("mypolitics", [])).toBe("reserved");
      expect(
        getQuizSlugProblem("4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b", []),
      ).toBe("reserved");
    });
  });

  describe("given the address of one of the app's own quizzes", () => {
    it("finds nothing, so that the quiz can move to the API", () => {
      expect(getQuizSlugProblem("qt-2025", [])).toBeUndefined();
      expect(getQuizSlugProblem("wyborczy-2023", [])).toBeUndefined();
    });
  });

  describe("given a slug the quiz has already", () => {
    it("is a duplicate", () => {
      expect(getQuizSlugProblem("woda", ["woda"])).toBe("duplicate");
    });
  });

  describe("given a quiz with as many slugs as the API allows", () => {
    it("is over the limit", () => {
      const slugs = Array.from({ length: 10 }, (_, index) => `adres-${index}`);

      expect(getQuizSlugProblem("jeszcze-jeden", slugs)).toBe("limit");
    });
  });
});
