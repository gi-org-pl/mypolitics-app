import { describe, expect, it } from "vitest";
import { createExampleAnswers } from "@/utils/quiz-example/createExampleAnswers";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";

import { getQuizBackground } from "./getQuizBackground";
import { getQuizPalette } from "./getQuizPalette";
import { getQuizSeed } from "./getQuizSeed";

const draw = (slug: string, colors: string[]) =>
  getQuizBackground({ slug, colors, width: 1440, height: 520, mode: "dark" });

describe("getQuizSeed()", () => {
  describe("given a quiz whose address has not changed", () => {
    it.each(["wyborczy-2023", "constructor"])("returns the slug %s", (slug) => {
      expect(getQuizSeed(slug)).toBe(slug);
    });
  });

  describe("given the quiz that moved to another address", () => {
    it("draws the picture and the example results it had before", () => {
      for (const colors of [[], ["#5CAA49", "#005CA9"]]) {
        expect(draw("qt-2025", colors)).toEqual(draw("mypolitics", colors));
      }

      expect(getQuizPalette("qt-2025", [])).toEqual(
        getQuizPalette("mypolitics", []),
      );
      expect(createExampleAnswers(identityResultQuiz, "qt-2025", 1)).toEqual(
        createExampleAnswers(identityResultQuiz, "mypolitics", 1),
      );
    });
  });

  describe("given a quiz published at an address other than the planned one", () => {
    it.each([
      ["test-filozoficzny", "filozoficzny"],
      ["test-polityczny-lat-90", "polskie-lata-90"],
      ["test-na-orientacje-seksualna", "orientacja-seksualna"],
      ["polityka-usa-2022", "polityka-usa"],
    ])("seeds %s as %s", (slug, seed) => {
      expect(getQuizSeed(slug)).toBe(seed);
    });
  });
});
