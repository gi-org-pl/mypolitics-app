import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useIsPageVisible } from "./useIsPageVisible";

const setVisibility = (state: DocumentVisibilityState) => {
  vi.spyOn(document, "visibilityState", "get").mockReturnValue(state);
  document.dispatchEvent(new Event("visibilitychange"));
};

describe("useIsPageVisible()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given a shown tab", () => {
    it("is true", () => {
      const { result } = renderHook(() => useIsPageVisible());

      expect(result.current).toBe(true);
    });
  });

  describe("when the tab is hidden and shown again", () => {
    it("follows it", () => {
      const { result } = renderHook(() => useIsPageVisible());

      act(() => setVisibility("hidden"));
      expect(result.current).toBe(false);

      act(() => setVisibility("visible"));
      expect(result.current).toBe(true);
    });
  });

  describe("when the component goes away", () => {
    it("stops listening", () => {
      const remove = vi.spyOn(document, "removeEventListener");
      const { unmount } = renderHook(() => useIsPageVisible());

      unmount();

      expect(remove).toHaveBeenCalledWith(
        "visibilitychange",
        expect.any(Function),
      );
    });
  });
});
