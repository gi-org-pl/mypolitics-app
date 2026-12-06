import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { toPreviewFromSurvey } from "./toPreviewFromSurvey";

describe("toPreviewFromSurvey()", () => {
  describe("given a quiz with a hidden orientation", () => {
    it("draws the visible ones with their pictures and colours", () => {
      const survey = createSurvey({
        orientations: [
          createOrientation("a", "Zieloni", {
            imageUrl: "https://example.org/a.png",
            color: "#4EB96F",
          }),
          createOrientation("b", "Ukryta", {
            isHidden: true,
            color: "#E54C3C",
          }),
          createOrientation("c", "Bez koloru"),
        ],
      });

      expect(toPreviewFromSurvey(survey)).toEqual({
        colors: ["#4EB96F"],
        orientations: [
          { imageUrl: "https://example.org/a.png", color: "#4EB96F" },
          { imageUrl: undefined, color: undefined },
        ],
        questionCount: survey.questions.length,
      });
    });
  });
});
