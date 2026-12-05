import { describe, expect, it } from "vitest";

import { animateEveryMove } from "./animateEveryMove";

const move = {
  active: null,
  containerId: "questions",
  previousContainerId: "questions",
  id: "q1",
  isDragging: false,
  isSorting: false,
  items: ["q2", "q1"],
  previousItems: ["q2", "q1"],
  index: 0,
  newIndex: 1,
  transition: { duration: 300, easing: "ease-in-out" },
  wasDragging: false,
};

describe("animateEveryMove()", () => {
  describe("given an item moved with a button, not dragged", () => {
    it("slides it to its new place", () => {
      expect(animateEveryMove(move)).toBe(true);
    });
  });

  describe("given no transition, under reduced motion", () => {
    it("slides nothing", () => {
      expect(animateEveryMove({ ...move, transition: null })).toBe(false);
    });
  });

  describe("given an item that stays where it was", () => {
    it("slides nothing", () => {
      expect(animateEveryMove({ ...move, newIndex: 0 })).toBe(false);
    });
  });
});
