import { describe, expect, it } from "vitest";

import { toAxisMove } from "./toAxisMove";

describe("toAxisMove()", () => {
  describe("given a move too small to name", () => {
    it.each([0, 0.019, -0.019])("names nothing for %d", (distance) => {
      expect(toAxisMove(distance)).toBeNull();
    });
  });

  describe("given a slight move", () => {
    it.each([
      [0.02, "end"],
      [-0.079, "start"],
    ])("calls %d slight, towards the %s pole", (distance, towards) => {
      expect(toAxisMove(distance)).toEqual({ size: "slightly", towards });
    });
  });

  describe("given a clear move", () => {
    it.each([
      [0.08, "end"],
      [-0.5, "start"],
    ])("calls %d clear, towards the %s pole", (distance, towards) => {
      expect(toAxisMove(distance)).toEqual({ size: "clearly", towards });
    });
  });
});
