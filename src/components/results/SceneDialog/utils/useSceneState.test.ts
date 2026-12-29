import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useSceneState } from "./useSceneState";

const renderState = () =>
  renderHook(({ isOpen }) => useSceneState(isOpen), {
    initialProps: { isOpen: true },
  });

describe("useSceneState", () => {
  describe("given an open dialog", () => {
    it("starts with nothing changed, and keeps a change", () => {
      const { result } = renderState();

      expect(result.current.value).toBeUndefined();
      act(() => result.current.change({ x: 1 }));
      expect(result.current.value).toEqual({ x: 1 });
    });
  });

  describe("when the dialog is closed and opened again", () => {
    it("keeps the change while it fades out, and then starts anew", () => {
      const { result, rerender } = renderState();

      act(() => result.current.change("moved"));
      rerender({ isOpen: false });
      expect(result.current.value).toBe("moved");

      rerender({ isOpen: true });
      expect(result.current.value).toBeUndefined();
    });
  });
});
