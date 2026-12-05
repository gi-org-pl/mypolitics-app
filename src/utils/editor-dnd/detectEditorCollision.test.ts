import type { ClientRect } from "@dnd-kit/core";
import { describe, expect, it } from "vitest";

import { detectEditorCollision } from "./detectEditorCollision";

const rect = (left: number, top: number, size = 100): ClientRect => ({
  left,
  top,
  right: left + size,
  bottom: top + size,
  width: size,
  height: size,
});

// Two slots side by side, the dragged pill overlapping the second.
const args = (pointer: { x: number; y: number } | null) => {
  const rects = new Map([
    ["first", rect(0, 0)],
    ["second", rect(200, 0)],
  ]);

  return {
    active: {
      id: "pill",
      data: { current: undefined },
      rect: { current: { initial: null, translated: null } },
    },
    collisionRect: rect(180, 10, 80),
    droppableRects: rects,
    droppableContainers: [...rects.keys()].map((id) => ({
      id,
      key: id,
      data: { current: undefined },
      disabled: false,
      node: { current: null },
      rect: { current: rects.get(id) ?? null },
    })),
    pointerCoordinates: pointer,
  } as unknown as Parameters<typeof detectEditorCollision>[0];
};

describe("detectEditorCollision()", () => {
  describe("given a pointer inside a target", () => {
    it("is over the target under the pointer, whatever the pill overlaps", () => {
      expect(
        detectEditorCollision(args({ x: 50, y: 50 })).map(({ id }) => id),
      ).toEqual(["first"]);
    });
  });

  describe("given no pointer, as with the keyboard", () => {
    it("is over the target the pill overlaps", () => {
      expect(detectEditorCollision(args(null)).map(({ id }) => id)).toEqual([
        "second",
      ]);
    });
  });
});
