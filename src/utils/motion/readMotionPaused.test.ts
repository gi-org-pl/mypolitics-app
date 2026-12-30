import { afterEach, describe, expect, it, vi } from "vitest";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";

import { motionPauseStore } from "./motionPauseStore";
import { readMotionPaused } from "./readMotionPaused";

describe("readMotionPaused()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    motionPauseStore.unsaved = undefined;
  });

  describe("given a person who has not chosen", () => {
    it("knows of no choice", () => {
      expect(readMotionPaused()).toBeUndefined();
    });
  });

  describe("given a choice kept from an earlier visit", () => {
    it.each([
      ["true", true],
      ["false", false],
    ])("reads %s", (stored, isPaused) => {
      window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, stored);

      expect(readMotionPaused()).toBe(isPaused);
    });

    it("takes anything else for no choice", () => {
      window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, "1");

      expect(readMotionPaused()).toBeUndefined();
    });
  });

  describe("given a choice the browser did not store", () => {
    it("reads it from the memory of the page", () => {
      motionPauseStore.unsaved = true;

      expect(readMotionPaused()).toBe(true);
    });
  });
});
