import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useKeptOrientations } from "./useKeptOrientations";

const ENDS = [
  { side: "start" as const, orientations: [{ id: "a" }, { id: "b" }] },
  { side: "end" as const, orientations: [{ id: "c" }, { id: "d" }] },
];

describe("useKeptOrientations()", () => {
  describe("given crowded ends", () => {
    it("keeps the first of each until another is picked", () => {
      const { result } = renderHook(() => useKeptOrientations(ENDS));

      expect(result.current.values).toEqual({ start: "a", end: "c" });

      act(() => result.current.keep("end", "d"));

      expect(result.current.values).toEqual({ start: "a", end: "d" });
    });
  });

  describe("given an end with no orientation", () => {
    it("keeps nothing there", () => {
      const { result } = renderHook(() =>
        useKeptOrientations([{ side: "start", orientations: [] }]),
      );

      expect(result.current.values).toEqual({});
    });
  });
});
