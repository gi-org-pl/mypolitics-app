import { describe, expect, it } from "vitest";

import { getLoopLook } from "./getLoopLook";

describe("getLoopLook()", () => {
  describe("given the rest", () => {
    it("draws nothing lifted, lit or placed", () => {
      expect(getLoopLook("rest")).toEqual({
        isLifted: false,
        isTravelled: false,
        isDropTarget: false,
        isPlaced: false,
      });
    });
  });

  describe("given the pick-up", () => {
    it("lifts the pill where it was, with nothing lit yet", () => {
      expect(getLoopLook("lift")).toEqual({
        isLifted: true,
        isTravelled: false,
        isDropTarget: false,
        isPlaced: false,
      });
    });
  });

  describe("given the way to the answer", () => {
    it("sends the lifted pill to the answer and lights it", () => {
      expect(getLoopLook("over")).toEqual({
        isLifted: true,
        isTravelled: true,
        isDropTarget: true,
        isPlaced: false,
      });
    });
  });

  describe("given the drop", () => {
    it("places the pill on the answer, with nothing in the air", () => {
      expect(getLoopLook("dropped")).toEqual({
        isLifted: false,
        isTravelled: false,
        isDropTarget: false,
        isPlaced: true,
      });
    });
  });
});
