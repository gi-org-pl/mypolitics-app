import { afterEach, describe, expect, it, vi } from "vitest";

import { waitForCard } from "./waitForCard";

describe("waitForCard", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("waits until the card stops changing and its images are loaded", async () => {
    vi.useFakeTimers();

    const card = document.createElement("div");
    const image = document.createElement("img");
    const isComplete = vi.spyOn(image, "complete", "get");
    let isReady = false;

    isComplete.mockReturnValue(false);
    waitForCard(card).then(() => {
      isReady = true;
    });

    await vi.advanceTimersByTimeAsync(60);
    card.append(image);
    await vi.advanceTimersByTimeAsync(1000);

    expect(isReady).toBe(false);

    isComplete.mockReturnValue(true);
    await vi.advanceTimersByTimeAsync(300);

    expect(isReady).toBe(true);
  });

  it("gives up waiting for an image that never comes", async () => {
    vi.useFakeTimers();

    const card = document.createElement("div");
    const image = document.createElement("img");

    vi.spyOn(image, "complete", "get").mockReturnValue(false);
    card.append(image);

    const wait = waitForCard(card);

    await vi.advanceTimersByTimeAsync(10_000);

    await expect(wait).resolves.toBeUndefined();
  });
});
