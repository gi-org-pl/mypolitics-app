import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useSlideToConfirm } from "./useSlideToConfirm";

const element = (width: number) =>
  ({ getBoundingClientRect: () => ({ width }) }) as HTMLDivElement;

const setup = (trackWidth = 300) => {
  const onConfirm = vi.fn();
  const hook = renderHook(() => useSlideToConfirm(onConfirm));

  hook.result.current.trackRef.current = element(trackWidth);
  hook.result.current.knobRef.current = element(40);

  return { onConfirm, result: hook.result };
};

const key = (name: string) => ({ key: name, preventDefault: vi.fn() }) as never;

const pointer = (clientX: number) =>
  ({ clientX, pointerId: 1, currentTarget: {} }) as never;

describe("useSlideToConfirm()", () => {
  describe("when Home is pressed after a move", () => {
    it("goes back to the start", () => {
      const { result } = setup();

      act(() => result.current.onKeyDown(key("ArrowRight")));
      act(() => result.current.onKeyDown(key("Home")));

      expect(result.current.offset).toBe(0);
    });
  });

  describe("when the down arrow and End are pressed", () => {
    it("moves back, then confirms at once", () => {
      const { onConfirm, result } = setup();

      act(() => result.current.onKeyDown(key("ArrowUp")));
      act(() => result.current.onKeyDown(key("ArrowDown")));
      expect(result.current.offset).toBe(0);

      act(() => result.current.onKeyDown(key("End")));
      expect(onConfirm).toHaveBeenCalledTimes(1);
    });
  });

  describe("when Space is pressed", () => {
    it("confirms at once, like Enter", () => {
      const { onConfirm, result } = setup();

      act(() => result.current.onKeyDown(key(" ")));

      expect(onConfirm).toHaveBeenCalledTimes(1);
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
      const { onConfirm, result } = setup();

      act(() => result.current.onPointerMove(pointer(200)));
      act(() => result.current.onPointerUp());

      expect(result.current.offset).toBe(0);
      expect(onConfirm).not.toHaveBeenCalled();
    });
  });

  describe("given a track not measured yet", () => {
    it("confirms nothing when the knob is let go", () => {
      const { onConfirm, result } = setup(0);

      act(() => result.current.onPointerDown(pointer(0)));
      act(() => result.current.onPointerMove(pointer(500)));
      act(() => result.current.onPointerUp());

      expect(onConfirm).not.toHaveBeenCalled();
      expect(result.current.share).toBe(0);
    });
  });

  describe("given no track at all", () => {
    it("measures no way to go", () => {
      const onConfirm = vi.fn();
      const { result } = renderHook(() => useSlideToConfirm(onConfirm));

      act(() => result.current.onKeyDown(key("ArrowRight")));

      expect(result.current.offset).toBe(0);
    });
  });

  describe("when the knob is let go past most of the way", () => {
    it("goes on to the end and confirms", () => {
      const { onConfirm, result } = setup();

      act(() => result.current.onPointerDown(pointer(0)));
      act(() => result.current.onPointerMove(pointer(230)));
      act(() => result.current.onPointerUp());

      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(result.current.offset).toBe(252);
      expect(result.current.isDragging).toBe(false);
    });
  });

  describe("given it is disabled", () => {
    it("takes neither a press of the pointer nor a key", () => {
      const onConfirm = vi.fn();
      const { result } = renderHook(() => useSlideToConfirm(onConfirm, true));

      result.current.trackRef.current = element(300);
      result.current.knobRef.current = element(40);
      act(() => result.current.onPointerDown(pointer(0)));
      act(() => result.current.onPointerMove(pointer(260)));
      act(() => result.current.onPointerUp());
      act(() => result.current.onKeyDown(key("End")));

      expect(result.current.offset).toBe(0);
      expect(onConfirm).not.toHaveBeenCalled();
    });
  });

  describe("when it is disabled and enabled again without a confirmation", () => {
    it("leaves the knob where it was", () => {
      const onConfirm = vi.fn();
      const { result, rerender } = renderHook(
        ({ isDisabled }) => useSlideToConfirm(onConfirm, isDisabled),
        { initialProps: { isDisabled: false } },
      );

      result.current.trackRef.current = element(300);
      result.current.knobRef.current = element(40);
      act(() => result.current.onKeyDown(key("ArrowRight")));
      rerender({ isDisabled: true });
      rerender({ isDisabled: false });

      expect(result.current.offset).toBe(63);
    });
  });
});
