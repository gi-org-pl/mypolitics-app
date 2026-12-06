import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { FEATURED_QUIZ } from "@/constants/home";

import { toHomeQuizSurvey } from "./toHomeQuizSurvey";

describe("toHomeQuizSurvey()", () => {
  describe("given a quiz of the home page", () => {
    it("names it, with nothing to answer or to draw", () => {
      expect(toHomeQuizSurvey(FEATURED_QUIZ, i18n)).toMatchObject({
        id: "mypolitics",
        name: "myPolitics",
        questions: [],
        orientations: [],
        resultModules: [],
      });
    });
  });
});
