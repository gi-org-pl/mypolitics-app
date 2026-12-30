import { afterEach, describe, expect, it, vi } from "vitest";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { setMotionPaused } from "./setMotionPaused";
import { subscribeToMotion } from "./subscribeToMotion";

const reportStorage = (key: string | null) =>
  window.dispatchEvent(new StorageEvent("storage", { key }));

describe("subscribeToMotion()", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("while subscribed", () => {
    it("reports the stop-motion button of this page", () => {
      const onChange = vi.fn();
      const unsubscribe = subscribeToMotion(onChange);

      setMotionPaused(true);
      unsubscribe();

      expect(onChange).toHaveBeenCalledOnce();
    });

    it("reports the button of another tab and a storage that was cleared, and no other key", () => {
      const onChange = vi.fn();
      const unsubscribe = subscribeToMotion(onChange);

      reportStorage("something-else");
      expect(onChange).not.toHaveBeenCalled();

      reportStorage(MOTION_PAUSE_STORAGE_KEY);
      reportStorage(null);
      unsubscribe();

      expect(onChange).toHaveBeenCalledTimes(2);
    });

    it("reports a change of the setting of the browser", () => {
      const change = stubReducedMotion(false);
      const onChange = vi.fn();
      const unsubscribe = subscribeToMotion(onChange);

      change(true);
      unsubscribe();

      expect(onChange).toHaveBeenCalledOnce();
    });
  });

  describe("after it is left", () => {
    it("reports nothing", () => {
      const change = stubReducedMotion(false);
      const onChange = vi.fn();

      subscribeToMotion(onChange)();
      setMotionPaused(true);
      reportStorage(MOTION_PAUSE_STORAGE_KEY);
      change(true);

      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
