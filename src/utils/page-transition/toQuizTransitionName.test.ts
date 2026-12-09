import { describe, expect, it } from "vitest";

import { toQuizTransitionName } from "./toQuizTransitionName";

describe("toQuizTransitionName()", () => {
  describe("given a slug", () => {
    it("names the picture of that quiz", () => {
      expect(toQuizTransitionName("mypolitics")).toBe("quiz-mypolitics");
    });

    it("keeps a slug that starts with a digit a valid name", () => {
      expect(toQuizTransitionName("8values")).toBe("quiz-8values");
    });

    it("is the same whatever the letter case", () => {
      expect(toQuizTransitionName("MyPolitics")).toBe("quiz-mypolitics");
    });
  });

  describe("given a slug with characters a name cannot hold", () => {
    it("puts a hyphen in their place", () => {
      expect(toQuizTransitionName("ąę quiz.2")).toBe("quiz----quiz-2");
    });
  });
});
