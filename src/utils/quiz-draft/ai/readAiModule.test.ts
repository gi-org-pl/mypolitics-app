import { describe, expect, it } from "vitest";

import { createTestContext, testId } from "./aiReply.fixtures";
import { readAiModule } from "./readAiModule";

const IDS = {
  orientations: { piesi: "o-1", kierowcy: "o-2" },
  axes: { x: "a-1", y: "a-2" },
};
const PLACE = { list: "resultModules" as const, index: 2 };

describe("readAiModule()", () => {
  describe("given a module of the reply", () => {
    it("answers it with a new id and the new ids it points at", () => {
      expect(
        readAiModule(
          {
            type: "nolan_chart",
            column: "end",
            orientationIds: ["piesi"],
            axisIds: ["x", "y"],
          },
          2,
          createTestContext(IDS),
        ),
      ).toEqual({
        id: testId(1),
        type: "nolan_chart",
        position: 2,
        column: "end",
        orientationIds: ["o-1"],
        axisIds: ["a-1", "a-2"],
        values: [],
      });
    });
  });

  describe("given a module with only its type", () => {
    it("stands in the start column and points at nothing", () => {
      expect(
        readAiModule({ type: "horizontal_bar" }, 0, createTestContext()),
      ).toMatchObject({ column: "start", orientationIds: [], axisIds: [] });
    });
  });

  describe("given a module the reader refuses", () => {
    it.each([
      [
        "no type",
        {},
        { code: "invalid-field", field: "type", value: "undefined" },
      ],
      [
        "a type the editor does not know",
        { type: "pie_chart" },
        { code: "unknown-value", field: "type", value: "pie_chart" },
      ],
      [
        "a column that is not a side",
        { type: "header", column: "middle" },
        { code: "unknown-value", field: "column", value: "middle" },
      ],
      [
        "an axis the reply does not have",
        { type: "double_axis", axisIds: ["z"] },
        { code: "unknown-axis", field: "axisIds", value: "z" },
      ],
      [
        "an orientation the reply does not have",
        { type: "header", orientationIds: ["rowery"] },
        {
          code: "unknown-orientation",
          field: "orientationIds",
          value: "rowery",
        },
      ],
    ])("reports %s", (_, module, problem) => {
      const context = createTestContext(IDS);

      readAiModule(module, 2, context);

      expect(context.problems).toEqual([{ place: PLACE, ...problem }]);
    });
  });

  describe("given something that is not an object", () => {
    it("answers nothing", () => {
      expect(readAiModule("ranking", 0, createTestContext())).toBeUndefined();
    });
  });
});
