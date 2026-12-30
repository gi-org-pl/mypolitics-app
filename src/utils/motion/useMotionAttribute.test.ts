import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MOTION_ATTRIBUTE } from "@/constants/motion";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { setMotionPaused } from "./setMotionPaused";
import { useMotionAttribute } from "./useMotionAttribute";

const readAttribute = () =>
  document.documentElement.getAttribute(MOTION_ATTRIBUTE);

describe("useMotionAttribute()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute(MOTION_ATTRIBUTE);
  });

  describe("given the setting of the browser", () => {
    it.each([
      [true, "off"],
      [false, "on"],
    ])("marks the root element for %s with %s", (matches, mark) => {
      stubReducedMotion(matches);
      renderHook(() => useMotionAttribute());

      expect(readAttribute()).toBe(mark);
    });
  });

  describe("when the person chooses or the setting changes", () => {
    it("follows at once", () => {
      const change = stubReducedMotion(false);

      renderHook(() => useMotionAttribute());
      act(() => change(true));
      expect(readAttribute()).toBe("off");

      act(() => setMotionPaused(false));
      expect(readAttribute()).toBe("on");
    });
  });
});
