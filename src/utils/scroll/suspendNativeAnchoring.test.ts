import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { suspendNativeAnchoring } from "./suspendNativeAnchoring";

describe("suspendNativeAnchoring()", () => {
  beforeEach(() => vi.useFakeTimers());

  afterEach(() => {
    vi.runAllTimers();
    vi.useRealTimers();
    document.body.replaceChildren();
  });

  describe("given the page scrolls", () => {
    it("turns the anchoring of the page off for the time given, then on again", () => {
      suspendNativeAnchoring(document.documentElement, 400);

      expect(document.body.style.overflowAnchor).toBe("none");

      vi.advanceTimersByTime(400);

      expect(document.body.style.overflowAnchor).toBe("");
    });
  });

  describe("given a second change made in the meantime", () => {
    it("keeps the anchoring off until the end of the second one", () => {
      suspendNativeAnchoring(document.documentElement, 400);
      vi.advanceTimersByTime(300);
      suspendNativeAnchoring(document.documentElement, 400);
      vi.advanceTimersByTime(100);

      expect(document.body.style.overflowAnchor).toBe("none");

      vi.advanceTimersByTime(300);

      expect(document.body.style.overflowAnchor).toBe("");
    });
  });

  describe("given a box that scrolls", () => {
    it("turns the anchoring of that box off", () => {
      const box = document.createElement("div");

      document.body.append(box);
      suspendNativeAnchoring(box, 400);

      expect(box.style.overflowAnchor).toBe("none");
      expect(document.body.style.overflowAnchor).toBe("");
    });
  });
});
