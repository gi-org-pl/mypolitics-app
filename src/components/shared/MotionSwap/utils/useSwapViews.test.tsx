import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { setMotionPaused } from "@/utils/motion/setMotionPaused";

import { useSwapViews } from "./useSwapViews";

const render = (key: string, content: string) =>
  renderHook(({ viewKey, text }) => useSwapViews(viewKey, text), {
    initialProps: { viewKey: key, text: content },
  });

const describeViews = (views: ReturnType<typeof useSwapViews>) =>
  views.map(
    ({ key, content, isLeaving }) =>
      `${key}:${String(content)}${isLeaving ? " (leaving)" : ""}`,
  );

describe("useSwapViews()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given one view", () => {
    it("is that view, with its latest content", () => {
      const { result, rerender } = render("list", "a");

      rerender({ viewKey: "list", text: "b" });

      expect(describeViews(result.current)).toEqual(["list:b"]);
    });
  });

  describe("when the key changes", () => {
    it("adds the old view as it was last drawn, leaving, for the time of an exit", () => {
      const { result, rerender } = render("list", "a");

      rerender({ viewKey: "group", text: "g" });

      expect(describeViews(result.current)).toEqual([
        "group:g",
        "list:a (leaving)",
      ]);

      act(() => vi.advanceTimersByTime(150));

      expect(describeViews(result.current)).toEqual(["group:g"]);
    });

    it("gives a second change its own full exit", () => {
      const { result, rerender } = render("a", "1");

      rerender({ viewKey: "b", text: "2" });
      act(() => vi.advanceTimersByTime(100));
      rerender({ viewKey: "c", text: "3" });
      act(() => vi.advanceTimersByTime(100));

      expect(describeViews(result.current)).toEqual([
        "c:3",
        "a:1 (leaving)",
        "b:2 (leaving)",
      ]);
    });
  });

  describe("given the visitor stopped the motion on the site", () => {
    it("drops the old view at once", () => {
      setMotionPaused(true);

      const { result, rerender } = render("list", "a");

      rerender({ viewKey: "group", text: "g" });

      expect(describeViews(result.current)).toEqual(["group:g"]);
    });
  });

  describe("when the key comes back while its view is still leaving", () => {
    it("draws the view with a new render key, and drops the leaving one", () => {
      const { result, rerender } = render("list", "a");
      const [{ renderKey: first }] = result.current;

      rerender({ viewKey: "group", text: "g" });
      rerender({ viewKey: "list", text: "a" });

      expect(describeViews(result.current)).toEqual([
        "list:a",
        "group:g (leaving)",
      ]);
      expect(result.current[0].renderKey).not.toBe(first);
    });
  });
});
