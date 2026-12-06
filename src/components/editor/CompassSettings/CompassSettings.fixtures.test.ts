import { describe, expect, it } from "vitest";

import {
  createCompassDraft,
  findCompassModule,
  toCompassAxes,
} from "./CompassSettings.fixtures";

describe("CompassSettings fixtures", () => {
  describe("given the compass draft", () => {
    const draft = createCompassDraft();

    it("finds the compass module with the names of the frames", () => {
      const module = findCompassModule(draft);

      expect(module.type).toBe("nolan_chart");
      expect(module.values.map(({ key }) => key)).toContain("label.centre");
    });

    it("lists the axes with their names and kinds", () => {
      expect(toCompassAxes(draft)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ name: "Budżet", kind: "compass_x" }),
          expect.objectContaining({ name: "Transport", kind: "compass_y" }),
        ]),
      );
    });
  });

  describe("given a draft without a compass module", () => {
    it("falls back to the first module", () => {
      const draft = createCompassDraft();
      const modules = draft.resultModules.filter(
        ({ type }) => type !== "nolan_chart",
      );

      expect(findCompassModule({ ...draft, resultModules: modules })).toBe(
        modules[0],
      );
    });
  });

  describe("given an axis without a name", () => {
    it("names it with an empty text", () => {
      const draft = createCompassDraft();
      const unnamed = {
        ...draft,
        axes: draft.axes.map((axis) => ({ ...axis, copies: [] })),
      };

      expect(toCompassAxes(unnamed).every(({ name }) => name === "")).toBe(
        true,
      );
    });
  });
});
