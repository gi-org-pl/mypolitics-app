import { describe, expect, it } from "vitest";

import { PATHS } from "./paths";

describe("PATHS.quiz()", () => {
  describe("given a slug", () => {
    it("returns the address of a quiz", () => {
      expect(PATHS.quiz("mypolitics")).toBe("/quizzes/mypolitics");
      expect(PATHS.quiz("prezydencki2025")).toBe("/quizzes/prezydencki2025");
    });

    it("leaves the letter case of the slug as it is", () => {
      expect(PATHS.quiz("MyPolitics")).toBe("/quizzes/MyPolitics");
    });

    it("puts the quiz under the address of the quizzes", () => {
      expect(PATHS.quiz("mypolitics")).toBe(`${PATHS.quizzes}/mypolitics`);
    });
  });

  describe("given a slug and a comparison link", () => {
    it("carries the link to join once the quiz is finished", () => {
      expect(PATHS.quiz("mypolitics", "a.b")).toBe(
        "/quizzes/mypolitics?porownaj=a.b",
      );
    });
  });

  describe("given a slug with characters an address gives a meaning to", () => {
    it("keeps them from changing the address", () => {
      expect(PATHS.quiz("a/b?c#d e")).toBe("/quizzes/a%2Fb%3Fc%23d%20e");
    });
  });
});

describe("PATHS.result()", () => {
  describe("given a result identifier", () => {
    it("returns the address of a result", () => {
      expect(PATHS.result("3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11")).toBe(
        "/results/3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11",
      );
    });
  });

  describe("given a result identifier and a comparison link", () => {
    it("carries the people compared with the result", () => {
      expect(PATHS.result("a", "a.b")).toBe("/results/a?porownaj=a.b");
    });

    it("keeps a link from changing the address", () => {
      expect(PATHS.result("a", "b&c")).toBe("/results/a?porownaj=b%26c");
    });
  });

  describe("given an identifier with characters an address gives a meaning to", () => {
    it("keeps them from changing the address", () => {
      expect(PATHS.result("a/b?c#d e")).toBe("/results/a%2Fb%3Fc%23d%20e");
    });
  });
});
