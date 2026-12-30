import { describe, expect, it } from "vitest";

import type { ResolutionContext, ResultModule } from "@/types/results";
import {
  CONSISTENT_ANSWERS,
  CONTRADICTORY_ANSWERS,
} from "@/utils/compass/region/region.fixtures";
import {
  moduleQuiz,
  moduleQuizContext,
} from "@/utils/result-modules/resolveResult.fixtures";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { createSurveyAxis } from "@/utils/vitest/survey/createSurveyAxis";

import { resolveNolanChart } from "./resolveNolanChart";

const resolve = (
  overrides: Partial<ResultModule>,
  context: ResolutionContext = moduleQuizContext,
) =>
  resolveNolanChart(
    createResultModule("compass", "nolan_chart", overrides),
    context,
  );

describe("resolveNolanChart()", () => {
  describe("given a record that lists both compass axes", () => {
    it("returns the compass_x_axis as the horizontal axis and the compass_y_axis as the vertical one", () => {
      expect(resolve({ axisIds: ["compass-x", "compass-y"] })).toMatchObject({
        type: "nolan_chart",
        horizontal: {
          id: "compass-x",
          name: "gospodarczo",
          start: { orientation: { id: "left" }, value: 100 },
          end: { orientation: { id: "right" }, value: 0 },
        },
        vertical: {
          id: "compass-y",
          name: "światopoglądowo",
          start: { orientation: { id: "progress" }, value: 100 },
          end: { orientation: { id: "tradition" }, value: 0 },
        },
      });
    });

    it("gives each side of each axis its shown orientations, with their scores and pulls", () => {
      const resolved = resolve({ axisIds: ["compass-x", "compass-y"] });

      expect(resolved?.horizontal.members).toEqual({
        start: [
          {
            orientation: expect.objectContaining({ id: "left" }),
            value: 100,
            pull: 100,
          },
        ],
        end: [
          {
            orientation: expect.objectContaining({ id: "right" }),
            value: 0,
            pull: 0,
          },
        ],
      });
      expect(
        resolved?.vertical.members?.start.map(
          ({ orientation }) => orientation.id,
        ),
      ).toEqual(["progress"]);
    });

    it("finds them by their type, in whatever order the record lists them", () => {
      const resolved = resolve({ axisIds: ["compass-y", "compass-x"] });

      expect(resolved?.horizontal.id).toBe("compass-x");
      expect(resolved?.vertical.id).toBe("compass-y");
    });

    it("returns the labels and the colours of the record as read", () => {
      const labels = { centre: "Centrum", topLeftModerate: "Lewica" };
      const colors = { topLeft: "#ff0000" };

      expect(
        resolve({
          axisIds: ["compass-x", "compass-y"],
          config: {
            "color.topLeft": "#ff0000",
          },
          copies: {
            "label.centre": "Centrum",
            "label.topLeftModerate": "Lewica",
          },
        }),
      ).toMatchObject({ labels, colors });
    });

    it("returns each label and each colour by the name behind the prefix of its key, and no other", () => {
      const resolved = resolve({
        axisIds: ["compass-x", "compass-y"],
        config: {
          marker: 20,
          "color.topLeft": " #ff0000 ",
          "color.bottomRight": "#7c3aed",
          "color.centre": "#000000",
        },
        copies: {
          description: "Dwie osie.",
          title: "Kompas",
          "label.link": "Strona",
          "label.centre": "  Centrum\n",
          "label.topLeftExtremeShort": "Aut. lewica",
          "label.note": "Uwaga",
        },
      });

      expect(resolved?.labels).toStrictEqual({
        centre: "Centrum",
        topLeftExtremeShort: "Aut. lewica",
      });
      expect(resolved?.colors).toStrictEqual({
        topLeft: "#ff0000",
        bottomRight: "#7c3aed",
      });
    });

    it("leaves out a label that is blank, and a colour that does not pass the colour check", () => {
      const resolved = resolve({
        axisIds: ["compass-x", "compass-y"],
        config: {
          "color.topLeft": "red",
          "color.topRight": "var(--gi-red)",
          "color.bottomLeft": 7,
          "color.bottomRight": "#7c3aed",
        },
        copies: {
          "label.centre": " \n ",
          "label.topLeftModerate": "",
          "label.topRightModerate": "\t",
          "label.bottomLeftModerate": "Lewica wolnościowa",
        },
      });

      expect(resolved?.labels).toStrictEqual({
        bottomLeftModerate: "Lewica wolnościowa",
      });
      expect(resolved?.colors).toStrictEqual({ bottomRight: "#7c3aed" });
    });

    it("returns no label and no colour for a record that sets none", () => {
      const resolved = resolve({ axisIds: ["compass-x", "compass-y"] });

      expect(resolved?.labels).toStrictEqual({});
      expect(resolved?.colors).toStrictEqual({});
    });

    it("does not use an axis of the record that is not a compass axis", () => {
      const resolved = resolve({
        axisIds: ["economy-axis", "compass-x", "society-axis", "compass-y"],
      });

      expect(resolved?.horizontal.id).toBe("compass-x");
      expect(resolved?.vertical.id).toBe("compass-y");
    });
  });

  describe("given how the axes are read", () => {
    it.each([
      [{ axisScale: "separate" }, "separate"],
      [{ axisScale: "proportional" }, "proportional"],
      [{ axisScale: "halves" }, "proportional"],
      [{}, "proportional"],
    ])("returns %j as %s", (config, axisScale) => {
      expect(
        resolve({ axisIds: ["compass-x", "compass-y"], config })?.axisScale,
      ).toBe(axisScale);
    });
  });

  describe("given a record that does not list both compass axes", () => {
    it("returns nothing", () => {
      expect(resolve({ axisIds: [] })).toBeUndefined();
      expect(resolve({ axisIds: ["compass-x"] })).toBeUndefined();
      expect(resolve({ axisIds: ["compass-y"] })).toBeUndefined();
      expect(
        resolve({ axisIds: ["economy-axis", "society-axis"] }),
      ).toBeUndefined();
    });

    it("does not take a compass axis of the quiz the record does not list", () => {
      expect(
        resolve({ axisIds: ["compass-x", "economy-axis"] }),
      ).toBeUndefined();
    });
  });

  describe("given a compass axis that lacks a side", () => {
    it("returns nothing when a side has no shown orientation", () => {
      const survey = {
        ...moduleQuiz,
        axes: [
          createSurveyAxis("compass-x", ["left"], ["right"], {
            type: "compass_x_axis",
          }),
          createSurveyAxis("compass-y", ["progress"], ["secret"], {
            type: "compass_y_axis",
          }),
        ],
      };

      expect(
        resolve(
          { axisIds: ["compass-x", "compass-y"] },
          { ...moduleQuizContext, survey },
        ),
      ).toBeUndefined();
    });

    it("returns nothing when a side is empty", () => {
      const survey = {
        ...moduleQuiz,
        axes: [
          createSurveyAxis("compass-x", [], ["right"], {
            type: "compass_x_axis",
          }),
          createSurveyAxis("compass-y", ["progress"], ["tradition"], {
            type: "compass_y_axis",
          }),
        ],
      };

      expect(
        resolve(
          { axisIds: ["compass-x", "compass-y"] },
          { ...moduleQuizContext, survey },
        ),
      ).toBeUndefined();
    });
  });

  describe("given a result with answers", () => {
    it("adds how the answers built the position, on the record's own axes", () => {
      const resolved = resolve({ axisIds: ["compass-x", "compass-y"] });

      expect(resolved?.contributions).toBeDefined();
      expect(Array.isArray(resolved?.contributions?.arrows)).toBe(true);
    });
  });

  // q1 and q2 both score the horizontal axis, from two categories: the first
  // answer of q1 goes left, the second answer of q2 goes right. A prioritised
  // economy counts twice.
  describe("given a result whose taker prioritised a category", () => {
    const survey = {
      ...moduleQuiz,
      categories: moduleQuiz.categories.map((category) =>
        category.id === "economy" ? { ...category, weight: 2 } : category,
      ),
      questions: moduleQuiz.questions.map((question) =>
        question.id === "q2"
          ? { ...question, categoryId: "society" }
          : question,
      ),
    };
    const answers = [
      { questionId: "q1", answerId: "q1-a1" },
      { questionId: "q2", answerId: "q2-a2" },
    ];
    const resolveWith = (prioritizedCategoryIds?: string[]) =>
      resolve(
        { axisIds: ["compass-x", "compass-y"] },
        { survey, result: { scores: {}, answers, prioritizedCategoryIds } },
      )?.contributions?.position;

    it("weighs the questions of that category in how the position was built", () => {
      const plain = resolveWith();
      const weighed = resolveWith(["economy"]);

      expect(plain).toBeDefined();
      expect(weighed?.x).toBeLessThan(plain?.x ?? 0);
    });
  });

  describe("given a result without answers", () => {
    it("adds nothing about how the position was built", () => {
      const resolved = resolve(
        { axisIds: ["compass-x", "compass-y"] },
        {
          ...moduleQuizContext,
          result: { ...moduleQuizContext.result, answers: [] },
        },
      );

      expect(resolved).toBeDefined();
      expect(resolved).not.toHaveProperty("contributions");
    });
  });

  // The identity quiz's compass, with its two compass axes.
  describe("given a saved result of the identity quiz", () => {
    const resolveIdentity = (answers: typeof CONTRADICTORY_ANSWERS) =>
      resolveNolanChart(
        createResultModule("compass", "nolan_chart", {
          axisIds: [
            "8bd5f826-1aed-409b-8a6e-da4a76189c03",
            "092ea01d-2d31-4ee2-ae30-deffa1c7c096",
          ],
        }),
        {
          survey: identityQuiz,
          result: {
            id: "57046c94-27f8-459b-9a4a-5343da31f335",
            scores: {},
            answers,
          },
        },
      );

    it("adds the region of its position when its answers are spread", () => {
      const resolved = resolveIdentity(CONTRADICTORY_ANSWERS);

      expect(resolved?.region?.length).toBeGreaterThanOrEqual(3);
    });

    it("zooms the map of the dialog out to hold the whole region", () => {
      const resolved = resolveIdentity(CONTRADICTORY_ANSWERS);
      const window = resolved?.contributions?.window;

      for (const { x, y } of resolved?.region ?? []) {
        expect(Math.abs(x - (window?.centre.x ?? 0))).toBeLessThanOrEqual(
          (window?.half ?? 0) + 1e-9,
        );
        expect(Math.abs(y - (window?.centre.y ?? 0))).toBeLessThanOrEqual(
          (window?.half ?? 0) + 1e-9,
        );
      }
    });

    it("adds no region when its answers agree, so the map draws the halo", () => {
      expect(resolveIdentity(CONSISTENT_ANSWERS)).not.toHaveProperty("region");
    });
  });
});
