import type { ClientRect } from "@dnd-kit/core";
import { describe, expect, it } from "vitest";

import { getNextPlaceCoordinates } from "./getNextPlaceCoordinates";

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
const ids = [...places.keys()];

const press = (
  code: string,
  id: string,
  over = id,
  collisionRect = places.get(id),
) =>
  getNextPlaceCoordinates(new KeyboardEvent("keydown", { code }), {
    active: id,
    currentCoordinates: { x: 0, y: 0 },
    context: {
      active: {
        id,
        data: {
          current: {
            sortable: {
              containerId: "questions",
              items: ids,
              index: ids.indexOf(id),
            },
          },
        },
      },
      collisionRect,
      droppableRects: places,
      over: { id: over },
    },
  } as unknown as Parameters<typeof getNextPlaceCoordinates>[1]);

describe("getNextPlaceCoordinates()", () => {
  describe("given an arrow down", () => {
    it("lines the item up with the bottom of the next place", () => {
      expect(press("ArrowDown", "q1")).toEqual({ x: 0, y: 492 });
      expect(press("ArrowDown", "q2")).toEqual({ x: 0, y: 224 });
      expect(press("ArrowDown", "q1", "q2", rect(492, 100))).toEqual({
        x: 0,
        y: 604,
      });
    });
  });

  describe("given an arrow up", () => {
    it("lines the item up with the top of the place before", () => {
      expect(press("ArrowUp", "q3")).toEqual({ x: 0, y: 112 });
      expect(press("ArrowUp", "q2")).toEqual({ x: 0, y: 0 });
    });

    it("brings an item moved down back to its own place", () => {
      expect(press("ArrowUp", "q1", "q2", rect(492, 100))).toEqual({
        x: 0,
        y: 0,
      });
    });
  });

  describe("given the end of the list or another key", () => {
    it("moves the item nowhere", () => {
      expect(press("ArrowDown", "q3")).toBeUndefined();
      expect(press("ArrowUp", "q1")).toBeUndefined();
      expect(press("ArrowRight", "q1")).toBeUndefined();
    });
  });
});
