import { afterEach, describe, expect, it, vi } from "vitest";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";

import { motionPauseStore } from "./motionPauseStore";
import { readMotionPaused } from "./readMotionPaused";
import { setMotionPaused } from "./setMotionPaused";

describe("setMotionPaused()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    motionPauseStore.listeners.clear();
    motionPauseStore.unsaved = undefined;
  });

  describe.each([true, false])("given %s", (isPaused) => {
    it("keeps the choice for the next visit, in both directions", () => {
      setMotionPaused(isPaused);

      expect(window.localStorage.getItem(MOTION_PAUSE_STORAGE_KEY)).toBe(
        String(isPaused),
      );
    });

    it("tells those who follow it once the choice can be read", () => {
      const seen: (boolean | undefined)[] = [];

      motionPauseStore.listeners.add(() => seen.push(readMotionPaused()));
      setMotionPaused(isPaused);

      expect(seen).toEqual([isPaused]);
    });
  });

  describe("given a browser that refuses to store anything", () => {
    it("holds the last choice until the page is left", () => {
      vi.stubGlobal("localStorage", {
        getItem: () => null,
        setItem: () => {
          throw new Error("QuotaExceededError");
        },
      });

      setMotionPaused(true);
      expect(readMotionPaused()).toBe(true);

      setMotionPaused(false);
      expect(readMotionPaused()).toBe(false);
    });
  });
});
