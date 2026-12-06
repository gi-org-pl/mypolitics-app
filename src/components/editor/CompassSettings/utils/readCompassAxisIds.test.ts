import { describe, expect, it } from "vitest";

import { readCompassAxisIds } from "./readCompassAxisIds";

const AXES = [
  { id: "x1", name: "X1", kind: "compass_x" },
  { id: "x2", name: "X2", kind: "compass_x" },
  { id: "y1", name: "Y1", kind: "compass_y" },
  { id: "r", name: "R", kind: "regular" },
];

describe("readCompassAxisIds", () => {
  describe("given a module listing one axis of each compass kind", () => {
    it("reads them as X and Y", () => {
      expect(readCompassAxisIds({ axisIds: ["y1", "x1"] }, AXES)).toEqual({
        x: "x1",
        y: "y1",
      });
    });
  });

  describe("given several axes of one kind", () => {
    it("takes the first listed", () => {
      expect(readCompassAxisIds({ axisIds: ["x2", "x1"] }, AXES).x).toBe("x2");
    });
  });

  describe("given listed axes of another kind or unknown ones", () => {
    it("reads no side from them", () => {
      expect(readCompassAxisIds({ axisIds: ["r", "gone"] }, AXES)).toEqual({
        x: undefined,
        y: undefined,
      });
    });
  });
});
