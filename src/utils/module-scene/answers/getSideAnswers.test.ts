import { describe, expect, it } from "vitest";

import { getSideValue } from "@/utils/running-state/scores/getSideValue";
import { createAxisPair } from "@/utils/vitest/createAxisPair";
import { createScaleQuestion } from "@/utils/vitest/survey/createScaleQuestion";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import type { ResultSource } from "../resultSourceContext";
import { getSideAnswers } from "./getSideAnswers";

const axis = createAxisPair("city", "Autobus", "Samochód");
const { orientation: bus } = axis.start;
const { orientation: car } = axis.end;
const tram = { ...bus, id: "tram", name: "Tramwaj" };

// The side of the bus holds the tram as well; one question is about both.
const createSource = (axes: ResultSource["survey"]["axes"]): ResultSource => ({
  isOwn: true,
  survey: createSurvey({
    categories: [],
    orientations: [bus, tram, car],
    axes,
    questions: [
      createScaleQuestion("rails", "Miasto potrzebuje torów.", {
        forIds: [tram.id],
        againstIds: [car.id],
      }),
      createScaleQuestion("lane", "Potrzebne są buspasy.", {
        forIds: [bus.id, tram.id],
        againstIds: [car.id],
        weight: 2,
      }),
    ],
  }),
  result: {
    scores: {},
    answers: [
      { questionId: "rails", answerId: "rails-a1" },
      { questionId: "lane", answerId: "lane-a2" },
    ],
  },
});

const source = createSource([
  {
    id: "city",
    type: "axis",
    negativeOrientationIds: [bus.id, tram.id],
    positiveOrientationIds: [car.id],
    isMain: false,
  },
]);

const read = (from: ResultSource | null, side: "start" | "end") =>
  getSideAnswers(from, axis, side).map(({ questionId, points, maximum }) => [
    questionId,
    points,
    maximum,
  ]);

describe("getSideAnswers()", () => {
  describe("given a side that holds several orientations", () => {
    it("adds up what a question gave them, the most points first", () => {
      expect(read(source, "start")).toEqual([
        ["lane", 2, 4],
        ["rails", 1, 1],
      ]);
    });

    it("makes the percent the side is drawn with", () => {
      const answers = getSideAnswers(source, axis, "start");
      const add = (key: "points" | "maximum") =>
        answers.reduce((sum, answer) => sum + answer[key], 0);

      expect((add("points") / add("maximum")) * 100).toBe(
        getSideValue(
          {
            [bus.id]: { points: 1, maximum: 2 },
            [tram.id]: { points: 2, maximum: 3 },
          },
          [bus.id, tram.id],
        ),
      );
    });
  });

  describe("given a side with one orientation", () => {
    it("returns its answers, the ones that gave nothing too", () => {
      expect(read(source, "end")).toEqual([
        ["rails", 0, 1],
        ["lane", 0, 2],
      ]);
    });
  });

  describe("given an axis the quiz does not know", () => {
    it("returns the answers of the orientation that is drawn", () => {
      expect(read(createSource([]), "start")).toEqual([["lane", 1, 2]]);
    });
  });

  describe("given no result", () => {
    it("returns none", () => {
      expect(read(null, "start")).toEqual([]);
    });
  });
});
