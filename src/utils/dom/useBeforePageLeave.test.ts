import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useBeforePageLeave } from "./useBeforePageLeave";

const changeVisibility = (state: DocumentVisibilityState) => {
  vi.spyOn(document, "visibilityState", "get").mockReturnValue(state);
  document.dispatchEvent(new Event("visibilitychange"));
};

describe("useBeforePageLeave()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("when the page is about to be left", () => {
    it("calls the function given last", () => {
      const first = vi.fn();
      const second = vi.fn();
      const hook = renderHook(({ onLeave }) => useBeforePageLeave(onLeave), {
        initialProps: { onLeave: first },
      });

      hook.rerender({ onLeave: second });
      globalThis.dispatchEvent(new Event("beforeunload"));

      expect(first).not.toHaveBeenCalled();
      expect(second).toHaveBeenCalledOnce();
    });
  });

  describe("when the browser says only that the page is gone", () => {
    it("calls the function", () => {
      const onLeave = vi.fn();

      renderHook(() => useBeforePageLeave(onLeave));
      globalThis.dispatchEvent(new Event("pagehide"));

      expect(onLeave).toHaveBeenCalledOnce();
    });
  });

  describe("when the page is hidden", () => {
    it("calls the function, and not when the page is shown again", () => {
      const onLeave = vi.fn();

      renderHook(() => useBeforePageLeave(onLeave));
      changeVisibility("hidden");
      changeVisibility("visible");

      expect(onLeave).toHaveBeenCalledOnce();
    });
  });

  describe("after the component is gone", () => {
    it("calls nothing", () => {
      const onLeave = vi.fn();
      const hook = renderHook(() => useBeforePageLeave(onLeave));

      hook.unmount();
      globalThis.dispatchEvent(new Event("beforeunload"));
      globalThis.dispatchEvent(new Event("pagehide"));
      changeVisibility("hidden");

      expect(onLeave).not.toHaveBeenCalled();
    });
  });
});
