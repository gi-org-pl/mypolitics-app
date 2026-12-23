import { describe, expect, it } from "vitest";

import type { InsightOrientation, InsightQuestion } from "@/types/comparison";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { pickInsights } from "./pickInsights";

const toOrientation = (id: string, spread: number): InsightOrientation => ({
  orientation: createOrientation(id),
  values: [50, 50 + spread],
  spread,
});

const toQuestion = (id: string, spread: number): InsightQuestion => ({
  question: createSurveyQuestion(id, ["Za", "Przeciw"]),
  answers: [],
  spread,
});

const ids = <
  Item extends { orientation?: { id: string }; question?: { id: string } },
>(
  items: Item[],
) => items.map((item) => item.orientation?.id ?? item.question?.id);

const orientations = [5, 40, 0, 70, 12].map((spread, index) =>
  toOrientation(`o${index}`, spread),
);
const questions = [0, 3, 0, 1, 2, 0, 0, 3].map((spread, index) =>
  toQuestion(`q${index}`, spread),
);

describe("pickInsights()", () => {
  describe("given orientations and questions", () => {
    const insights = pickInsights(orientations, questions);

    it("agrees on the three orientations with the smallest spread", () => {
      expect(ids(insights.agree.orientations)).toEqual(["o2", "o0", "o4"]);
    });

    it("differs on the three with the largest spread", () => {
      expect(ids(insights.differ.orientations)).toEqual(["o3", "o1", "o4"]);
    });

    it("agrees on the first three questions answered the same, and counts all of them", () => {
      expect(ids(insights.agree.questions)).toEqual(["q0", "q2", "q5"]);
      expect(insights.agree.count).toBe(4);
    });

    it("differs on the three questions furthest apart, and counts every different one", () => {
      expect(ids(insights.differ.questions)).toEqual(["q1", "q7", "q4"]);
      expect(insights.differ.count).toBe(4);
    });
  });

  describe("given orientations everyone has the same value of", () => {
    const { agree, differ } = pickInsights(
      [0, 6, 0].map((spread, index) => toOrientation(`o${index}`, spread)),
      [],
    );

    it("differs only on those with a spread", () => {
      expect(ids(differ.orientations)).toEqual(["o1"]);
    });

    it("agrees on them first", () => {
      expect(ids(agree.orientations)).toEqual(["o0", "o2", "o1"]);
    });
  });

  describe("given nothing to pick", () => {
    it("has empty cards", () => {
      expect(pickInsights([], [])).toEqual({
        agree: { orientations: [], questions: [], count: 0 },
        differ: { orientations: [], questions: [], count: 0 },
      });
    });
  });
});
