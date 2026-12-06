import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useAxisKindChange } from "./useAxisKindChange";

const a = { id: "a", name: "A" };
const b = { id: "b", name: "B" };
const c = { id: "c", name: "C" };

describe("useAxisKindChange()", () => {
  describe("given a type that takes every orientation of the ends", () => {
    it("changes it at once", () => {
      const onKindChange = vi.fn();
      const { result } = renderHook(() =>
        useAxisKindChange({ sides: { start: [a, b], end: [c] } }, onKindChange),
      );

      act(() => result.current.request("compass_y"));

      expect(onKindChange).toHaveBeenCalledWith("compass_y");
      expect(result.current.pendingKind).toBeNull();
    });
  });

  describe("given a regular type and an end with two orientations", () => {
    it("waits, names the crowded end, and changes it with what is kept", () => {
      const onKindChange = vi.fn();
      const { result } = renderHook(() =>
        useAxisKindChange({ sides: { start: [a, b], end: [c] } }, onKindChange),
      );

      act(() => result.current.request("regular"));

      expect(onKindChange).not.toHaveBeenCalled();
      expect(result.current.pendingKind).toBe("regular");
      expect(result.current.crowdedEnds).toEqual([
        { side: "start", orientations: [a, b] },
      ]);

      act(() => result.current.confirm({ start: "b" }));

      expect(onKindChange).toHaveBeenCalledWith("regular", { start: "b" });
      expect(result.current.pendingKind).toBeNull();
      expect(result.current.crowdedEnds).toEqual([]);
    });

    it("changes nothing when it is cancelled", () => {
      const onKindChange = vi.fn();
      const { result } = renderHook(() =>
        useAxisKindChange({ sides: { start: [a, b], end: [] } }, onKindChange),
      );

      act(() => result.current.request("regular"));
      act(() => result.current.cancel());
      act(() => result.current.confirm({}));

      expect(onKindChange).not.toHaveBeenCalled();
      expect(result.current.pendingKind).toBeNull();
    });
  });

  describe("given an unknown type", () => {
    it("passes it on", () => {
      const onKindChange = vi.fn();
      const { result } = renderHook(() =>
        useAxisKindChange({ sides: { start: [a, b], end: [] } }, onKindChange),
      );

      act(() => result.current.request("radar"));

      expect(onKindChange).toHaveBeenCalledWith("radar");
    });
  });
});
