import type { ClientRect } from "@dnd-kit/core";
import { describe, expect, it } from "vitest";

import { detectAlignedItem } from "./detectAlignedItem";

const rect = (top: number, height: number): ClientRect => ({
  left: 0,
  top,
  width: 700,
  height,
  right: 700,
  bottom: top + height,
});

// Three questions, the second one open.
const places = new Map([
  ["q1", rect(0, 100)],
  ["q2", rect(112, 480)],
  ["q3", rect(604, 100)],
]);

const detect = (id: string, collisionRect: ClientRect) =>
  detectAlignedItem({
    active: { id },
    collisionRect,
    droppableRects: places,
    droppableContainers: [...places.keys()].map((key) => ({ id: key })),
    pointerCoordinates: null,
  } as unknown as Parameters<typeof detectAlignedItem>[0]).map(
    (collision) => collision.id,
  );

describe("detectAlignedItem()", () => {
  describe("given an item in its own place", () => {
    it("is over that place", () => {
      expect(detect("q2", rect(112, 480))).toEqual(["q2"]);
    });
  });

  describe("given an item moved below its own place", () => {
    it("is over the place its bottom edge is lined up with", () => {
      expect(detect("q1", rect(492, 100))).toEqual(["q2"]);
      expect(detect("q2", rect(224, 480))).toEqual(["q3"]);
    });
  });

  describe("given an item moved above its own place", () => {
    it("is over the place its top edge is lined up with", () => {
      expect(detect("q3", rect(112, 100))).toEqual(["q2"]);
      expect(detect("q2", rect(0, 480))).toEqual(["q1"]);
    });
  });
});
