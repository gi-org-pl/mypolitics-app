import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  mockResizeObserver,
  type ResizeObserverMock,
} from "@/utils/vitest/mockResizeObserver";

import { pinScroll } from "./pinScroll";

const placeAt = (element: Element, top: number) => {
  element.getBoundingClientRect = () => ({ top }) as DOMRect;
};

describe("pinScroll()", () => {
  let observer: ResizeObserverMock;
  let scrollBy: ReturnType<typeof vi.fn>;
  let target: HTMLElement;

  beforeEach(() => {
    vi.useFakeTimers();
    observer = mockResizeObserver();
    scrollBy = vi.fn();
    vi.stubGlobal("scrollBy", scrollBy);
    target = document.createElement("button");
    document.body.append(target);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.replaceChildren();
  });

  describe("given the target moved up by 300 px in the page", () => {
    it("scrolls the page up by as much at once", () => {
      placeAt(target, 100);

      pinScroll(target, 400, document.documentElement, 300);

      expect(scrollBy).toHaveBeenCalledWith({ top: -300, behavior: "instant" });
    });
  });

  describe("given the target did not move", () => {
    it("does not scroll", () => {
      placeAt(target, 400);

      pinScroll(target, 400, document.documentElement, 300);

      expect(scrollBy).not.toHaveBeenCalled();
    });
  });

  describe("while the layout keeps changing", () => {
    it("scrolls again on every change of the size of the content, until the movement is over", () => {
      placeAt(target, 400);
      pinScroll(target, 400, document.documentElement, 300);

      expect(observer.observers[0].elements).toEqual([document.body]);

      placeAt(target, 380);
      observer.resize(1000);
      expect(scrollBy).toHaveBeenLastCalledWith({
        top: -20,
        behavior: "instant",
      });

      vi.advanceTimersByTime(400);
      expect(observer.observers[0].isDisconnected).toBe(true);
    });
  });

  describe("given the content still moves when the time is up", () => {
    it("keeps the page where it is until the movement is over", () => {
      let isMoving = true;

      document.body.getAnimations = (() =>
        isMoving
          ? [
              {
                playState: "running",
                effect: { getComputedTiming: () => ({ endTime: 1500 }) },
              },
            ]
          : []) as never;
      placeAt(target, 400);
      pinScroll(target, 400, document.documentElement, 300);

      vi.advanceTimersByTime(500);
      expect(observer.observers[0].isDisconnected).toBe(false);

      isMoving = false;
      vi.advanceTimersByTime(100);
      expect(observer.observers[0].isDisconnected).toBe(true);
      Reflect.deleteProperty(document.body, "getAnimations");
    });
  });

  describe("when the visitor starts to scroll by themselves", () => {
    it("lets the page go", () => {
      placeAt(target, 400);
      pinScroll(target, 400, document.documentElement, 300);

      window.dispatchEvent(new Event("wheel"));

      expect(observer.observers[0].isDisconnected).toBe(true);
    });
  });

  describe("given a target in a box that scrolls", () => {
    it("scrolls that box and watches its content", () => {
      const box = document.createElement("div");
      const content = document.createElement("div");

      box.scrollBy = vi.fn();
      box.append(content);
      content.append(target);
      document.body.append(box);
      placeAt(target, 150);

      pinScroll(target, 200, box, 300);

      expect(box.scrollBy).toHaveBeenCalledWith({
        top: -50,
        behavior: "instant",
      });
      expect(observer.observers[0].elements).toEqual([content]);
      expect(scrollBy).not.toHaveBeenCalled();
    });
  });

  describe("given a target taken off the page", () => {
    it("does not scroll for it", () => {
      placeAt(target, 400);
      pinScroll(target, 400, document.documentElement, 300);
      target.remove();
      placeAt(target, 0);

      observer.resize(800);

      expect(scrollBy).not.toHaveBeenCalled();
    });
  });

  describe("given a browser without ResizeObserver", () => {
    it("still scrolls once", () => {
      vi.stubGlobal("ResizeObserver", undefined);
      placeAt(target, 100);

      const stop = pinScroll(target, 400, document.documentElement, 300);

      expect(scrollBy).toHaveBeenCalledTimes(1);
      expect(stop).not.toThrow();
    });
  });
});
