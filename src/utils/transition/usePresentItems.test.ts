import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { usePresentItems } from "./usePresentItems";

const getKey = (item: string) => item;

const render = (items: string[]) =>
  renderHook(({ list }) => usePresentItems(list, getKey), {
    initialProps: { list: items },
  });

const describeItems = (
  drawn: ReturnType<typeof usePresentItems<string>>,
): string[] =>
  drawn.map(({ key, isLeaving }) => (isLeaving ? `${key} (leaving)` : key));

describe("usePresentItems()", () => {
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

  describe("given a list that does not change", () => {
    it("draws its items, none leaving", () => {
      const { result } = render(["a", "b"]);

      expect(describeItems(result.current)).toEqual(["a", "b"]);
    });
  });

  describe("when items are taken out of the list - a ranking folded", () => {
    it("keeps drawing them in their old places, marked as leaving, until their exit is over", () => {
      const { result, rerender } = render(["a", "b", "c", "d"]);

      rerender({ list: ["a", "b"] });

      expect(describeItems(result.current)).toEqual([
        "a",
        "b",
        "c (leaving)",
        "d (leaving)",
      ]);

      act(() => vi.advanceTimersByTime(150));

      expect(describeItems(result.current)).toEqual(["a", "b"]);
    });
  });

  describe("when an item that is leaving comes back", () => {
    it("is drawn as an item of the list again", () => {
      const { result, rerender } = render(["a", "b"]);

      rerender({ list: ["a"] });
      rerender({ list: ["a", "b"] });

      expect(describeItems(result.current)).toEqual(["a", "b"]);
    });

    it("is drawn with its own key, never as the element that faded out", () => {
      const { result, rerender } = render(["a", "b"]);

      rerender({ list: ["a"] });
      expect(result.current[1].renderKey).toBe("b~leaving");

      rerender({ list: ["a", "b"] });
      expect(result.current[1].renderKey).toBe("b");
    });
  });

  describe("when items are added", () => {
    it("draws them with the rest", () => {
      const { result, rerender } = render(["a"]);

      rerender({ list: ["a", "b", "c"] });

      expect(describeItems(result.current)).toEqual(["a", "b", "c"]);
    });
  });

  describe("given reduced motion", () => {
    it("drops items that are taken out at once", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );

      const { result, rerender } = render(["a", "b"]);

      rerender({ list: ["a"] });

      expect(describeItems(result.current)).toEqual(["a"]);
    });
  });
});
