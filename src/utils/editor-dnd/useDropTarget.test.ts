import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useDropTarget } from "./useDropTarget";

const droppable = vi.hoisted(() => ({
  isOver: true,
  active: {
    data: { current: { kind: "orientation", orientationId: "a" } },
  } as unknown,
  data: undefined as unknown,
}));

vi.mock("@dnd-kit/core", () => ({
  useDroppable: ({ data }: { data: unknown }) => {
    droppable.data = data;
    return {
      setNodeRef: vi.fn(),
      isOver: droppable.isOver,
      active: droppable.active,
    };
  },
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

  describe("given the orientations it holds", () => {
    it("tells the drop layer about them, and is not over it for one of them", () => {
      const { result } = renderHook(() =>
        useDropTarget("answer-1", "Zgadzam się", ["a"]),
      );

      expect(droppable.data).toEqual({
        kind: "slot",
        targetId: "answer-1",
        label: "Zgadzam się",
        orientationIds: ["a"],
      });
      expect(result.current.isOver).toBe(false);
    });
  });

  describe("given an orientation it refuses above it", () => {
    it("refuses it, does not place it there and is not over it", () => {
      droppable.active = {
        data: { current: { kind: "orientation", orientationId: "b" } },
      };
      const { result } = renderHook(() =>
        useDropTarget("axis:1:end", "Prawa strona", ["a"], ["b"]),
      );

      expect(droppable.data).toEqual({
        kind: "slot",
        targetId: "axis:1:end",
        label: "Prawa strona",
        orientationIds: ["a", "b"],
      });
      expect(result.current).toMatchObject({ isOver: false, isRefused: true });
    });
  });

  describe("given an orientation it does not refuse above it", () => {
    it("is over it and does not refuse it", () => {
      droppable.active = {
        data: { current: { kind: "orientation", orientationId: "c" } },
      };
      const { result } = renderHook(() =>
        useDropTarget("axis:1:end", "Prawa strona", ["a"], ["b"]),
      );

      expect(result.current).toMatchObject({ isOver: true, isRefused: false });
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
      const { result } = renderHook(() =>
        useDropTarget("answer-1", "Zgadzam się", [], ["a"]),
      );

      expect(result.current).toMatchObject({ isOver: false, isRefused: false });
    });
  });
});
