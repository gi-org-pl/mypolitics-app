import { describe, expect, it } from "vitest";

import { getPageTransitionKind } from "./getPageTransitionKind";

describe("getPageTransitionKind()", () => {
  describe("given a view further on in the history", () => {
    it("is forward", () => {
      expect(
        getPageTransitionKind(
          { pathname: "/", index: 0 },
          { pathname: "/quizzes/mypolitics", index: 1 },
        ),
      ).toBe("forward");
    });
  });

  describe("given a view earlier in the history", () => {
    it("is back", () => {
      expect(
        getPageTransitionKind(
          { pathname: "/quizzes/mypolitics", index: 3 },
          { pathname: "/", index: 2 },
        ),
      ).toBe("back");
    });

    it("is back also from a result to its questionnaire", () => {
      expect(
        getPageTransitionKind(
          { pathname: "/results/abc", index: 4 },
          { pathname: "/surveys/mypolitics", index: 3 },
        ),
      ).toBe("back");
    });
  });

  describe("given a result reached from a questionnaire", () => {
    it("is revealed", () => {
      expect(
        getPageTransitionKind(
          { pathname: "/surveys/mypolitics", index: 3 },
          { pathname: "/results/abc", index: 4 },
        ),
      ).toBe("reveal");
    });
  });

  describe("given a result reached from anywhere else", () => {
    it("is forward", () => {
      expect(
        getPageTransitionKind(
          { pathname: "/results/abc", index: 1 },
          { pathname: "/results/def", index: 2 },
        ),
      ).toBe("forward");
    });
  });

  describe("given a history that does not say where the views stand", () => {
    it("is forward", () => {
      expect(
        getPageTransitionKind(
          { pathname: "/quizzes/mypolitics" },
          { pathname: "/" },
        ),
      ).toBe("forward");
    });
  });

  describe("given the first view of the app", () => {
    it("is forward", () => {
      expect(getPageTransitionKind(undefined, { pathname: "/" })).toBe(
        "forward",
      );
    });
  });
});
