import { describe, expect, it } from "vitest";

import {
  COMPASS_SOURCE,
  SOURCE_COMPASS,
  UNANSWERED_COMPASS_SOURCE,
} from "@/utils/module-scene/compassSource.fixtures";

import { getCompassAnswers } from "./getCompassAnswers";

describe("getCompassAnswers()", () => {
  describe("given a result with its answers", () => {
    const answers = getCompassAnswers(COMPASS_SOURCE, SOURCE_COMPASS);

    it("lists every question of the compass, the strongest move first", () => {
      expect(answers).toHaveLength(11);
      expect(answers[0]).toMatchObject({
        questionId: "market",
        categoryId: "districts",
        thesis: "Każda dzielnica powinna mieć swój rynek.",
        answer: "Zdecydowanie za",
        kind: "strongly-agree",
      });
    });

    it("adds up to the place the module draws", () => {
      const { horizontal, vertical } = SOURCE_COMPASS;
      const sum = (axis: "x" | "y") =>
        answers.reduce((total, { move }) => total + move[axis], 0) * 100;

      expect(sum("x")).toBeCloseTo(
        Number(horizontal.end.value) - Number(horizontal.start.value),
      );
      expect(sum("y")).toBeCloseTo(
        Number(vertical.end.value) - Number(vertical.start.value),
      );
    });

    it("keeps a skipped question, which moved nothing", () => {
      expect(answers.at(-1)).toEqual({
        questionId: "school",
        categoryId: "transport",
        thesis: "Pod szkołami nie powinno być aut.",
        answer: undefined,
        kind: undefined,
        move: { x: 0, y: 0 },
      });
    });
  });

  describe("given a quiz with two compasses", () => {
    it("counts only the questions of this one", () => {
      const [streets, buildings] = COMPASS_SOURCE.survey.axes;
      const [first] = COMPASS_SOURCE.survey.questions;
      const axes = [
        streets,
        buildings,
        { ...streets, id: "other", positiveOrientationIds: ["other-side"] },
      ];
      const otherQuestion = {
        ...first,
        id: "other-question",
        possibleAnswers: first.possibleAnswers.map((answer) => ({
          ...answer,
          orientationIds: ["other-side"],
        })),
      };

      expect(
        getCompassAnswers(
          {
            ...COMPASS_SOURCE,
            survey: {
              ...COMPASS_SOURCE.survey,
              axes,
              questions: [otherQuestion, ...COMPASS_SOURCE.survey.questions],
            },
          },
          SOURCE_COMPASS,
        ).map(({ questionId }) => questionId),
      ).not.toContain("other-question");
    });
  });

  describe("given nobody's answers", () => {
    it.each([
      ["saved without answers", UNANSWERED_COMPASS_SOURCE],
      ["an example", null],
    ])("lists nothing: %s", (_, source) => {
      expect(getCompassAnswers(source, SOURCE_COMPASS)).toEqual([]);
    });
  });
});
