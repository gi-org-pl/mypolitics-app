import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { QUIZ_BACKGROUND_DEFAULT_FRAME } from "@/constants/quiz-background";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { useQuizBackgroundFrame } from "./useQuizBackgroundFrame";

const box = (left: number, top: number, width: number, height: number) =>
  ({ left, top, width, height }) as DOMRect;

const createElement = (rect: DOMRect) => {
  const element = document.createElement("div");

  vi.spyOn(element, "getBoundingClientRect").mockReturnValue(rect);

  return element;
};

// Renders the hook with the band in its ref before the effect runs, as a
// mounted band would have it.
const renderFrame = (band: HTMLDivElement, text?: HTMLElement) => {
  const textRef = text === undefined ? undefined : { current: text };

  return renderHook(() => {
    const state = useQuizBackgroundFrame(textRef);

    state.frameRef.current = band;

    return state;
  });
};

describe("useQuizBackgroundFrame()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe("before anything is measured", () => {
    it("returns the default frame", () => {
      const { result } = renderHook(() => useQuizBackgroundFrame());

      expect(result.current.frame).toEqual(QUIZ_BACKGROUND_DEFAULT_FRAME);
    });
  });

  describe("given a band and its text", () => {
    it("measures the band and the zone of the text", () => {
      mockResizeObserver();

      const { result } = renderFrame(
        createElement(box(0, 100, 375, 380)),
        createElement(box(16, 170, 343, 120)),
      );

      expect(result.current.frame).toEqual({
        width: 375,
        height: 380,
        safe: { x: 0, y: 54, width: 375, height: 152 },
      });
    });

    it("watches both and measures again when one changes size", () => {
      const { observers } = mockResizeObserver();
      const band = createElement(box(0, 0, 375, 380));
      const text = createElement(box(16, 70, 343, 120));
      const { result } = renderFrame(band, text);

      expect(observers[0].elements).toEqual([band, text]);

      vi.mocked(band.getBoundingClientRect).mockReturnValue(
        box(0, 0, 1440, 400),
      );
      act(() => observers[0].callback([], {} as ResizeObserver));

      expect(result.current.frame).toMatchObject({ width: 1440, height: 400 });
    });

    it("keeps the same frame when a measurement changes nothing", () => {
      const { observers } = mockResizeObserver();
      const { result } = renderFrame(
        createElement(box(0, 0, 375, 380)),
        createElement(box(16, 70, 343, 120)),
      );
      const first = result.current.frame;

      act(() => observers[0].callback([], {} as ResizeObserver));

      expect(result.current.frame).toBe(first);
    });

    it("stops watching when the band goes away", () => {
      const { observers } = mockResizeObserver();
      const { unmount } = renderFrame(createElement(box(0, 0, 375, 380)));

      unmount();

      expect(observers[0].isDisconnected).toBe(true);
    });
  });

  describe("given a band without text", () => {
    it("measures the band and has no text zone", () => {
      mockResizeObserver();

      const { result } = renderFrame(createElement(box(0, 0, 800, 300)));

      expect(result.current.frame).toEqual({
        width: 800,
        height: 300,
        safe: undefined,
      });
    });
  });

  describe("given a band that is not laid out", () => {
    it("keeps the default frame", () => {
      mockResizeObserver();

      const { result } = renderFrame(createElement(box(0, 0, 0, 0)));

      expect(result.current.frame).toEqual(QUIZ_BACKGROUND_DEFAULT_FRAME);
    });
  });
});
