import type { ClientRect } from "@dnd-kit/core";
import { describe, expect, it, vi } from "vitest";

import { getEditorKeyboardCoordinates } from "./getEditorKeyboardCoordinates";

const rect = (
  left: number,
  top: number,
  width = 100,
  height = 40,
): ClientRect => ({
  left,
  top,
  width,
  height,
  right: left + width,
  bottom: top + height,
});

const SLOTS = new Map([
  ["slot:near", rect(200, 0)],
  ["slot:far", rect(400, 0)],
  ["slot:below", rect(0, 200)],
]);

// A pill of the pool at the top left, with three slots around it.
const press = (code: string, slots = SLOTS) => {
  const event = new KeyboardEvent("keydown", { code });
  const containers = [...slots.keys()].map((id) => ({
    id,
    disabled: false,
    data: { current: { kind: id.startsWith("slot:") ? "slot" : "item" } },
  }));

  vi.spyOn(event, "preventDefault");

  return {
    event,
    coordinates: getEditorKeyboardCoordinates(event, {
      active: "orientation:a",
      currentCoordinates: { x: 10, y: 10 },
      context: {
        active: {
          id: "orientation:a",
          data: { current: { kind: "orientation" } },
        },
        collisionRect: rect(0, 0),
        droppableRects: slots,
        droppableContainers: {
          getEnabled: () => containers,
          get: () => undefined,
        },
        over: null,
      },
    } as unknown as Parameters<typeof getEditorKeyboardCoordinates>[1]),
  };
};

describe("getEditorKeyboardCoordinates()", () => {
  describe("given a pill and slots in the arrow's direction", () => {
    it("moves onto the nearest slot that way", () => {
      const right = press("ArrowRight");

      expect(right.coordinates).toEqual({ x: 200, y: 0 });
      expect(right.event.preventDefault).toHaveBeenCalled();
      expect(press("ArrowDown").coordinates).toEqual({ x: 0, y: 200 });
      expect(
        press("ArrowUp", new Map([["slot:above", rect(0, -100)]])).coordinates,
      ).toEqual({ x: 0, y: -100 });
    });
  });

  describe("given no slot in the arrow's direction", () => {
    it("moves by the usual small step", () => {
      expect(press("ArrowLeft").coordinates).toEqual({ x: -15, y: 10 });
      expect(press("ArrowUp", new Map()).coordinates).toEqual({
        x: 10,
        y: -15,
      });
    });
  });

  describe("given a list item that is in the way of a slot", () => {
    it("moves onto the slot, where the pill can be dropped", () => {
      const rects = new Map([
        ["questions:q1", rect(0, 100)],
        ["slot:below", rect(0, 200)],
      ]);

      expect(press("ArrowDown", rects).coordinates).toEqual({ x: 0, y: 200 });
    });
  });

  describe("given a key that is not an arrow", () => {
    it("leaves the item where it is", () => {
      expect(press("KeyA").coordinates).toBeUndefined();
    });
  });

  describe("given a pill away from the origin, moved from slot to slot", () => {
    it("returns each next slot's corner, in the viewport space of the pill's rect", () => {
      const slots = new Map([
        ["slot:near", rect(600, 300)],
        ["slot:far", rect(800, 300)],
      ]);
      const move = (collisionRect: ClientRect, over: string | null) =>
        getEditorKeyboardCoordinates(
          new KeyboardEvent("keydown", { code: "ArrowRight" }),
          {
            active: "orientation:a",
            currentCoordinates: { x: collisionRect.left, y: collisionRect.top },
            context: {
              active: {
                id: "orientation:a",
                data: { current: { kind: "orientation" } },
              },
              collisionRect,
              droppableRects: slots,
              droppableContainers: {
                getEnabled: () =>
                  [...slots.keys()].map((id) => ({
                    id,
                    disabled: false,
                    data: { current: { kind: "slot" } },
                  })),
                get: () => undefined,
              },
              over: over ? { id: over } : null,
            },
          } as unknown as Parameters<typeof getEditorKeyboardCoordinates>[1],
        );

      expect(move(rect(420, 310, 160), null)).toEqual({ x: 600, y: 300 });
      expect(move(rect(600, 300, 160), "slot:near")).toEqual({
        x: 800,
        y: 300,
      });
    });
  });
});
