import { describe, expect, it } from "vitest";

import {
  AXIS_SOURCE,
  UNANSWERED_AXIS_SOURCE,
} from "@/utils/module-scene/axisSource.fixtures";
import { RANKING_SOURCE } from "@/utils/module-scene/rankingSource.fixtures";
import { SCENE_SINGLE_AXIS } from "@/utils/module-scene/sceneModules.fixtures";

import { getSourceAnswers } from "./getSourceAnswers";

const { id } = SCENE_SINGLE_AXIS.entry.orientation;

describe("getSourceAnswers()", () => {
  describe("given a result with its answers", () => {
    it("returns what each question gave the orientation, a skipped one too", () => {
      expect(
        getSourceAnswers(AXIS_SOURCE, id).map(({ points }) => points),
      ).toEqual([2, 1, 1, 0, 0]);
    });
  });

  describe("given a category", () => {
    it("returns the questions of that category, with no category prioritised", () => {
      const { survey, result } = RANKING_SOURCE;
      const source = {
        ...RANKING_SOURCE,
        survey: {
          ...survey,
          categories: survey.categories.map((category) => ({
            ...category,
            weight: 3,
          })),
        },
        result: { ...result, prioritizedCategoryIds: ["greenery"] },
      };
      const [first] = getSourceAnswers(source, "Piesi");
      const answers = getSourceAnswers(source, "Piesi", "greenery");

      expect(first.points).toBe(6);
      expect(answers.map(({ points }) => points)).toEqual([2, 2, 2, 1]);
    });
  });

  describe("given a result without answers, or no result", () => {
    it.each([[UNANSWERED_AXIS_SOURCE], [null]])("returns none", (source) => {
      expect(getSourceAnswers(source, id)).toEqual([]);
    });
  });
});
