import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { getAgreementScore } from "@/utils/comparison/agreement/getAgreementScore";

import { orientationQuiz } from "./orientation.fixtures";
import { toOrientationChoice } from "./toOrientationChoice";

const [left] = orientationQuiz.orientations;
const answers = [{ questionId: "q1", answerId: "q1-a1" }];

describe("toOrientationChoice()", () => {
  describe("given an orientation", () => {
    it("gives the agreement a comparison would give, and its coverage", () => {
      expect(toOrientationChoice(orientationQuiz, answers, left)).toEqual({
        orientation: left,
        score: getAgreementScore(orientationQuiz, answers, {
          mode: ComparisonMode.Orientation,
          orientation: left,
        }),
        coverage: { answered: 2, total: 3, share: 2 / 3 },
      });
    });
  });
});
