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

const SLOTS = [
  { id: "first", rect: rect(0, 0), data: { kind: "slot" } },
  { id: "second", rect: rect(200, 0), data: { kind: "slot" } },
];

// Two slots side by side, the dragged pill overlapping the second.
const args = (
  pointer: { x: number; y: number } | null,
  dragged: object = { kind: "orientation" },
  targets: { id: string; rect: ClientRect; data: object }[] = SLOTS,
) => {
  const rects = new Map(targets.map((target) => [target.id, target.rect]));

  return {
    active: {
      id: "dragged",
      data: { current: dragged },
      rect: { current: { initial: null, translated: null } },
    },
    collisionRect: rect(180, 10, 80),
    droppableRects: rects,
    droppableContainers: targets.map(({ id, data }) => ({
      id,
      key: id,
      data: { current: data },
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

  describe("given targets one inside another", () => {
    const question = { kind: "item", listId: "questions" };
    const nested = [
      { id: "slot", rect: rect(20, 20, 40), data: { kind: "slot" } },
      {
        id: "answer",
        rect: rect(10, 10, 60),
        data: { kind: "item", listId: "answers:q2" },
      },
      { id: "question", rect: rect(0, 0), data: question },
    ];
    const over = (dragged: object, pointer: { x: number; y: number } | null) =>
      detectEditorCollision(args(pointer, dragged, nested)).map(({ id }) => id);

    it("is over the one the dragged thing can be dropped on", () => {
      expect(over(question, { x: 40, y: 40 })).toEqual(["question"]);
      expect(over(question, null)).toEqual(["question"]);
      expect(over({ kind: "orientation" }, { x: 40, y: 40 })).toEqual(["slot"]);
    });
  });
});
