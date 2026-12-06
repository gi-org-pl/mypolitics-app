import { act, renderHook } from "@testing-library/react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";

import { setMotionPaused } from "./setMotionPaused";
import { useIsMotionPaused } from "./useIsMotionPaused";

const Probe = () => String(useIsMotionPaused());

describe("useIsMotionPaused()", () => {
  afterEach(() => window.localStorage.clear());

  describe("given nothing stopped", () => {
    it("is false", () => {
      const { result } = renderHook(() => useIsMotionPaused());

      expect(result.current).toBe(false);
    });
  });

  describe("when the visitor stops the movement and starts it again", () => {
    it("follows at once and keeps the choice in the storage", () => {
      const { result } = renderHook(() => useIsMotionPaused());

      act(() => setMotionPaused(true));
      expect(result.current).toBe(true);
      expect(window.localStorage.getItem(MOTION_PAUSE_STORAGE_KEY)).toBe(
        "true",
      );

      act(() => setMotionPaused(false));
      expect(result.current).toBe(false);
      expect(window.localStorage.getItem(MOTION_PAUSE_STORAGE_KEY)).toBeNull();
    });
  });

  describe("when another tab changes the choice", () => {
    it("follows it", () => {
      const { result } = renderHook(() => useIsMotionPaused());

      act(() => {
        window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, "true");
        window.dispatchEvent(
          new StorageEvent("storage", { key: MOTION_PAUSE_STORAGE_KEY }),
        );
      });

      expect(result.current).toBe(true);
    });

    it("ignores a change of another key", () => {
      const { result } = renderHook(() => useIsMotionPaused());

      act(() => {
        window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, "true");
        window.dispatchEvent(new StorageEvent("storage", { key: "other" }));
      });

      expect(result.current).toBe(false);
    });
  });

  describe("given the prerender", () => {
    it("is false, whatever the storage holds", () => {
      window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, "true");

      expect(renderToString(createElement(Probe))).toBe("false");
    });
  });
});
