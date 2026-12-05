import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useSlideToDelete } from "./useSlideToDelete";

const element = (width: number) =>
  ({ getBoundingClientRect: () => ({ width }) }) as HTMLDivElement;

const setup = (trackWidth = 300) => {
  const onDelete = vi.fn();
  const hook = renderHook(() => useSlideToDelete(onDelete));

  hook.result.current.trackRef.current = element(trackWidth);
  hook.result.current.knobRef.current = element(40);

  return { onDelete, result: hook.result };
};

const key = (name: string) => ({ key: name, preventDefault: vi.fn() }) as never;

const pointer = (clientX: number) =>
  ({ clientX, pointerId: 1, currentTarget: {} }) as never;

describe("useSlideToDelete()", () => {
  describe("when Home is pressed after a move", () => {
    it("goes back to the start", () => {
      const { result } = setup();

      act(() => result.current.onKeyDown(key("ArrowRight")));
      act(() => result.current.onKeyDown(key("Home")));

      expect(result.current.offset).toBe(0);
    });
  });

  describe("when the down arrow and End are pressed", () => {
    it("moves back, then deletes at once", () => {
      const { onDelete, result } = setup();

      act(() => result.current.onKeyDown(key("ArrowUp")));
      act(() => result.current.onKeyDown(key("ArrowDown")));
      expect(result.current.offset).toBe(0);

      act(() => result.current.onKeyDown(key("End")));
      expect(onDelete).toHaveBeenCalledTimes(1);
    });
  });

  describe("when Space is pressed", () => {
    it("deletes at once, like Enter", () => {
      const { onDelete, result } = setup();

      act(() => result.current.onKeyDown(key(" ")));

      expect(onDelete).toHaveBeenCalledTimes(1);
    });
  });

  describe("when another key is pressed", () => {
    it("leaves it to the page", () => {
      const { result } = setup();
      const tab = key("Tab");

      act(() => result.current.onKeyDown(tab));

      expect(
        (tab as { preventDefault: () => void }).preventDefault,
      ).not.toHaveBeenCalled();
    });
  });

  describe("when the pointer moves or lets go without a press", () => {
    it("does nothing", () => {
      const { onDelete, result } = setup();

      act(() => result.current.onPointerMove(pointer(200)));
      act(() => result.current.onPointerUp());

      expect(result.current.offset).toBe(0);
      expect(onDelete).not.toHaveBeenCalled();
    });
  });

  describe("given a track not measured yet", () => {
    it("deletes nothing when the knob is let go", () => {
      const { onDelete, result } = setup(0);

      act(() => result.current.onPointerDown(pointer(0)));
      act(() => result.current.onPointerMove(pointer(500)));
      act(() => result.current.onPointerUp());

      expect(onDelete).not.toHaveBeenCalled();
      expect(result.current.share).toBe(0);
    });
  });

  describe("given no track at all", () => {
    it("measures no way to go", () => {
      const onDelete = vi.fn();
      const { result } = renderHook(() => useSlideToDelete(onDelete));

      act(() => result.current.onKeyDown(key("ArrowRight")));

      expect(result.current.offset).toBe(0);
    });
  });

  describe("when the knob is let go past most of the way", () => {
    it("goes on to the end and deletes", () => {
      const { onDelete, result } = setup();

      act(() => result.current.onPointerDown(pointer(0)));
      act(() => result.current.onPointerMove(pointer(230)));
      act(() => result.current.onPointerUp());

      expect(onDelete).toHaveBeenCalledTimes(1);
      expect(result.current.offset).toBe(252);
      expect(result.current.isDragging).toBe(false);
    });
  });
});
