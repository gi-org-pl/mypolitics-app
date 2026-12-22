import { describe, expect, it } from "vitest";

import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getExampleTargets } from "./getExampleTargets";

describe("getExampleTargets()", () => {
  describe("given a quiz with a header", () => {
    it("returns the header's orientations", () => {
      expect(
        getExampleTargets({
          axes: [],
          questions: [],
          resultModules: [
            createResultModule("ranking", "horizontal_bar", {
              orientationIds: ["p"],
            }),
            createResultModule("header", "header", {
              orientationIds: ["a", "b"],
            }),
          ],
        }),
      ).toEqual(["a", "b"]);
    });
  });

  describe("given a quiz without a header", () => {
    it("returns the identities' orientations, or else the first ranking's", () => {
      expect(
        getExampleTargets({
          axes: [],
          questions: [],
          resultModules: [
            createResultModule("ranking", "horizontal_bar", {
              orientationIds: ["p"],
            }),
            createResultModule("identity", "archetype", {
              orientationIds: ["i"],
            }),
          ],
        }),
      ).toEqual(["i"]);
      expect(
        getExampleTargets({
          axes: [],
          questions: [],
          resultModules: [
            createResultModule("ranking", "horizontal_bar", {
              orientationIds: ["p", "q"],
            }),
          ],
        }),
      ).toEqual(["p", "q"]);
    });
  });

  describe("given a quiz that checks knowledge and shows one bar", () => {
    it("returns the end of the correct answers, whichever end it is", () => {
      const questions = createSurvey().questions.map((question) => ({
        ...question,
        possibleAnswers: question.possibleAnswers.map((answer, index) => ({
          ...answer,
          orientationIds: [index === 0 ? "correct" : "wrong"],
        })),
      }));

      expect(
        getExampleTargets({
          axes: [
            {
              id: "axis",
              type: "axis",
              positiveOrientationIds: ["wrong"],
              negativeOrientationIds: ["correct"],
              isMain: false,
            },
          ],
          questions,
          resultModules: [
            createResultModule("bar", "double_axis", { axisIds: ["axis"] }),
          ],
        }),
      ).toEqual(["correct"]);
    });
  });

  describe("given a quiz whose modules name no orientation", () => {
    it("returns none", () => {
      expect(
        getExampleTargets({
          axes: [],
          questions: [],
          resultModules: [createResultModule("t", "traits")],
        }),
      ).toEqual([]);
    });
  });
});
