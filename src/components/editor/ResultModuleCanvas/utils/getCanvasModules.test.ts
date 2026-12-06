import { describe, expect, it } from "vitest";

import type { ResultModuleType } from "@/types/results";

import {
  CANVAS_SURVEY,
  CANVAS_SURVEY_MISSING_AXES,
} from "../ResultModuleCanvas.fixtures";
import { getCanvasModules } from "./getCanvasModules";

describe("getCanvasModules()", () => {
  describe("given a quiz with a module of every type", () => {
    it("sets the header apart and the others in their columns, in order", () => {
      const canvas = getCanvasModules(CANVAS_SURVEY);
      const sorted = [...CANVAS_SURVEY.resultModules].sort(
        (a, b) => a.position - b.position,
      );

      expect(canvas.header?.module.type).toBe("header");
      expect(canvas.header?.resolved?.orientation).toBeDefined();
      expect(canvas.orderedIds).toEqual(sorted.map(({ id }) => id));
      expect(
        canvas.start.every(({ module }) => module.column === "start"),
      ).toBe(true);
      expect(canvas.end.every(({ module }) => module.column === "end")).toBe(
        true,
      );
      expect(canvas.start.length + canvas.end.length).toBe(sorted.length - 1);
    });

    it("draws every module with the sample result", () => {
      const canvas = getCanvasModules(CANVAS_SURVEY);

      expect(
        [...canvas.start, ...canvas.end].every(({ resolved }) => resolved),
      ).toBe(true);
    });
  });

  describe("given a module that points at nothing", () => {
    it("leaves it with nothing to draw", () => {
      const canvas = getCanvasModules(CANVAS_SURVEY_MISSING_AXES);
      const multiAxis = [...canvas.start, ...canvas.end].find(
        ({ module }) => module.type === "multi_axis",
      );

      expect(multiAxis?.resolved).toBeUndefined();
    });
  });

  describe("given a module of a type the app does not know", () => {
    it("leaves it out", () => {
      const canvas = getCanvasModules({
        ...CANVAS_SURVEY,
        resultModules: [
          ...CANVAS_SURVEY.resultModules,
          {
            ...CANVAS_SURVEY.resultModules[1],
            id: "future",
            type: "future" as ResultModuleType,
          },
        ],
      });

      expect(canvas.orderedIds).not.toContain("future");
    });
  });

  describe("given no header", () => {
    it("has none", () => {
      expect(
        getCanvasModules({
          ...CANVAS_SURVEY,
          resultModules: CANVAS_SURVEY.resultModules.filter(
            ({ type }) => type !== "header",
          ),
        }).header,
      ).toBeUndefined();
    });
  });
});
