import { describe, expect, it } from "vitest";

import type { EditorDragData, EditorDropData } from "@/types/editor-dnd";

import { isDropTargetFor } from "./isDropTargetFor";

const item = (listId: string, itemId: string): EditorDragData => ({
  kind: "item",
  listId,
  itemId,
  label: itemId,
});

const orientation: EditorDragData = {
  kind: "orientation",
  orientationId: "a",
  label: "a",
};

const slot: EditorDropData = { kind: "slot", targetId: "end", label: "end" };

describe("isDropTargetFor()", () => {
  describe("given an item of a list", () => {
    it("takes only the places of its own list", () => {
      const question = item("questions", "q1");

      expect(isDropTargetFor(question, item("questions", "q2"))).toBe(true);
      expect(isDropTargetFor(question, item("answers:q2", "a1"))).toBe(false);
      expect(isDropTargetFor(question, slot)).toBe(false);
    });
  });

  describe("given an orientation", () => {
    it("takes only slots", () => {
      expect(isDropTargetFor(orientation, slot)).toBe(true);
      expect(isDropTargetFor(orientation, item("axes", "x1"))).toBe(false);
      expect(isDropTargetFor(orientation, undefined)).toBe(false);
    });
  });
});
