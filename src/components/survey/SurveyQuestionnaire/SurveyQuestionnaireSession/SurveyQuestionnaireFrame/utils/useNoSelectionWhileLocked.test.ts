import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useNoSelectionWhileLocked } from "./useNoSelectionWhileLocked";

const startSelection = (): boolean =>
  document.body.dispatchEvent(
    new Event("selectstart", { bubbles: true, cancelable: true }),
  );

describe("useNoSelectionWhileLocked()", () => {
  describe("given a locked screen", () => {
    it("stops any selection from starting in the document", () => {
      renderHook(() => useNoSelectionWhileLocked(true));

      expect(startSelection()).toBe(false);
    });
  });

  describe("given an open screen", () => {
    it("lets a selection start", () => {
      renderHook(() => useNoSelectionWhileLocked(false));

      expect(startSelection()).toBe(true);
    });
  });

  describe("when the lock ends", () => {
    it("lets a selection start again", () => {
      const { rerender } = renderHook(
        ({ isLocked }) => useNoSelectionWhileLocked(isLocked),
        { initialProps: { isLocked: true } },
      );

      rerender({ isLocked: false });

      expect(startSelection()).toBe(true);
    });
  });

  describe("when the screen is left while locked", () => {
    it("lets a selection start again", () => {
      const { unmount } = renderHook(() => useNoSelectionWhileLocked(true));

      unmount();

      expect(startSelection()).toBe(true);
    });
  });
});
