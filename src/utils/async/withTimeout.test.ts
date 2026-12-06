import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { withTimeout } from "./withTimeout";

describe("withTimeout()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given a promise that settles in time", () => {
    it("resolves with its value and clears the timer", async () => {
      const value = withTimeout(Promise.resolve("done"), 1000, "late");

      await expect(value).resolves.toBe("done");
      expect(vi.getTimerCount()).toBe(0);
    });

    it("passes a rejection on as it is", async () => {
      const failure = new Error("boom");

      await expect(
        withTimeout(Promise.reject(failure), 1000, "late"),
      ).rejects.toBe(failure);
      expect(vi.getTimerCount()).toBe(0);
    });
  });

  describe("given a promise that takes longer than the limit", () => {
    it("resolves with the fallback", async () => {
      const value = withTimeout(
        new Promise<string>(() => undefined),
        1000,
        "late",
      );

      await vi.advanceTimersByTimeAsync(1000);

      await expect(value).resolves.toBe("late");
    });
  });
});
