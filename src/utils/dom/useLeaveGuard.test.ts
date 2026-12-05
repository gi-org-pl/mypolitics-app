import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useLeaveGuard } from "./useLeaveGuard";

const leave = () => {
  const event = new Event("beforeunload", { cancelable: true });

  globalThis.dispatchEvent(event);

  return event.defaultPrevented;
};

describe("useLeaveGuard()", () => {
  describe("while active", () => {
    it("asks before the page is left", () => {
      renderHook(() => useLeaveGuard(true));

      expect(leave()).toBe(true);
    });
  });

  describe("while not active, or after it stops", () => {
    it("lets the page go", () => {
      const hook = renderHook(({ isActive }) => useLeaveGuard(isActive), {
        initialProps: { isActive: true },
      });

      hook.rerender({ isActive: false });

      expect(leave()).toBe(false);
    });
  });
});
