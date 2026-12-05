import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useDropTarget } from "./useDropTarget";

const droppable = vi.hoisted(() => ({
  isOver: true,
  active: { data: { current: { kind: "orientation" } } } as unknown,
}));

vi.mock("@dnd-kit/core", () => ({
  useDroppable: () => ({ setNodeRef: vi.fn(), ...droppable }),
}));

describe("useDropTarget()", () => {
  describe("given an orientation above the slot", () => {
    it("is over it", () => {
      expect(
        renderHook(() => useDropTarget("answer-1", "Zgadzam się")).result
          .current.isOver,
      ).toBe(true);
    });
  });

  describe("given a list item above it, or nothing dragged", () => {
    it("is not over it", () => {
      droppable.active = { data: { current: { kind: "item" } } };
      expect(
        renderHook(() => useDropTarget("answer-1", "Zgadzam się")).result
          .current.isOver,
      ).toBe(false);

      droppable.active = null;
      expect(
        renderHook(() => useDropTarget("answer-1", "Zgadzam się")).result
          .current.isOver,
      ).toBe(false);
    });
  });
});
