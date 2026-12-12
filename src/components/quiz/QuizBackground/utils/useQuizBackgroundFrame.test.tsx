import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  QUIZ_BACKGROUND_DEFAULT_FRAME,
  QUIZ_BACKGROUND_REDRAW_DELAY_MS,
} from "@/constants/quiz-background";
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

// Reports a new size of the band to the hook's observer.
const resizeBand = (
  band: HTMLElement,
  observer: { callback: ResizeObserverCallback },
  rect: DOMRect,
) => {
  vi.mocked(band.getBoundingClientRect).mockReturnValue(rect);
  act(() => observer.callback([], {} as ResizeObserver));
};

const waitForRedraw = (ms = QUIZ_BACKGROUND_REDRAW_DELAY_MS) =>
  act(() => vi.advanceTimersByTime(ms));

describe("useQuizBackgroundFrame()", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe("before anything is measured", () => {
    it("returns the default frame, not measured", () => {
      const { result } = renderHook(() => useQuizBackgroundFrame());

      expect(result.current.frame).toEqual(QUIZ_BACKGROUND_DEFAULT_FRAME);
      expect(result.current.isMeasured).toBe(false);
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
      expect(result.current.isMeasured).toBe(true);
    });

    it("watches both", () => {
      const { observers } = mockResizeObserver();
      const band = createElement(box(0, 0, 375, 380));
      const text = createElement(box(16, 70, 343, 120));

      renderFrame(band, text);

      expect(observers[0].elements).toEqual([band, text]);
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

  describe("given a band whose height changes within its picture", () => {
    it("keeps the drawn frame on every step of the change", () => {
      vi.useFakeTimers();
      const { observers } = mockResizeObserver();
      const band = createElement(box(0, 0, 1440, 1000));
      const { result } = renderFrame(
        band,
        createElement(box(500, 80, 440, 60)),
      );
      const first = result.current.frame;

      for (const height of [980, 900, 800, 950, 1000]) {
        resizeBand(band, observers[0], box(0, 0, 1440, height));
        expect(result.current.frame).toBe(first);
      }
      waitForRedraw();

      expect(result.current.frame).toBe(first);
    });
  });

  describe("given a band that outgrows its picture", () => {
    it("draws a taller picture once the band keeps its size", () => {
      vi.useFakeTimers();
      const { observers } = mockResizeObserver();
      const band = createElement(box(0, 0, 1440, 1000));
      const { result } = renderFrame(band);
      const first = result.current.frame;

      for (const height of [1010, 1030, 1050]) {
        resizeBand(band, observers[0], box(0, 0, 1440, height));
        waitForRedraw(QUIZ_BACKGROUND_REDRAW_DELAY_MS - 1);
        expect(result.current.frame).toBe(first);
      }
      waitForRedraw(1);

      expect(result.current.frame).toEqual({
        width: 1440,
        height: 1260,
        safe: undefined,
      });
    });

    it("keeps the picture when the band fits it again before the delay", () => {
      vi.useFakeTimers();
      const { observers } = mockResizeObserver();
      const band = createElement(box(0, 0, 1440, 1000));
      const { result } = renderFrame(band);
      const first = result.current.frame;

      resizeBand(band, observers[0], box(0, 0, 1440, 1100));
      resizeBand(band, observers[0], box(0, 0, 1440, 990));
      waitForRedraw();

      expect(result.current.frame).toBe(first);
    });
  });

  describe("given a band that settles much shorter than its picture", () => {
    it("draws for its exact size once it keeps that size", () => {
      vi.useFakeTimers();
      const { observers } = mockResizeObserver();
      const band = createElement(box(0, 0, 375, 1064));
      const { result } = renderFrame(band);

      resizeBand(band, observers[0], box(0, 0, 375, 783));
      waitForRedraw();

      expect(result.current.frame).toEqual({
        width: 375,
        height: 783,
        safe: undefined,
      });
    });
  });

  describe("given a band whose width changes", () => {
    it("draws for the exact new size once the width settles", () => {
      vi.useFakeTimers();
      const { observers } = mockResizeObserver();
      const band = createElement(box(0, 0, 1440, 400));
      const { result } = renderFrame(band);

      for (const width of [1430, 1420, 1410]) {
        resizeBand(band, observers[0], box(0, 0, width, 400));
      }

      expect(result.current.frame).toMatchObject({ width: 1440, height: 400 });

      waitForRedraw();

      expect(result.current.frame).toMatchObject({ width: 1410, height: 400 });
    });

    it("draws nothing after the band went away", () => {
      vi.useFakeTimers();
      const { observers } = mockResizeObserver();
      const band = createElement(box(0, 0, 1440, 400));
      const { result, unmount } = renderFrame(band);

      resizeBand(band, observers[0], box(0, 0, 1280, 400));
      unmount();

      expect(vi.getTimerCount()).toBe(0);
      expect(result.current.frame).toMatchObject({ width: 1440 });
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
