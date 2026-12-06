import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useOrientationFormState } from "./useOrientationFormState";

describe("useOrientationFormState()", () => {
  describe("at first", () => {
    it("is closed", () => {
      const { result } = renderHook(() => useOrientationFormState());

      expect(result.current.opened).toBeNull();
    });
  });

  describe("when opened for a new orientation, then for one of the pool", () => {
    it("opens each time with a new key, then closes", () => {
      const { result } = renderHook(() => useOrientationFormState());

      act(() => result.current.openNew());
      const first = result.current.opened;

      expect(first?.orientationId).toBeUndefined();
      act(() => result.current.open("a"));

      expect(result.current.opened?.orientationId).toBe("a");
      expect(result.current.opened?.key).not.toBe(first?.key);
      act(() => result.current.close());

      expect(result.current.opened).toBeNull();
    });
  });
});
