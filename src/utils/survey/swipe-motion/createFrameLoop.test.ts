import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createFrameLoop } from "./createFrameLoop";

const FRAME_MS = 16;

describe("createFrameLoop()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("runs a movement frame by frame until it is over", () => {
    const step = vi.fn((_seconds: number) => step.mock.calls.length < 3);

    createFrameLoop().run(step);
    vi.advanceTimersByTime(FRAME_MS * 10);

    expect(step).toHaveBeenCalledTimes(3);
    expect(step.mock.calls[2][0]).toBeCloseTo(FRAME_MS / 1000);
  });

  it("puts a new movement in the place of the one under way", () => {
    const loop = createFrameLoop();
    const first = vi.fn(() => true);
    const second = vi.fn(() => true);

    loop.run(first);
    loop.run(second);
    vi.advanceTimersByTime(FRAME_MS);

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledOnce();
  });

  it("stops at once, and takes a second stop calmly", () => {
    const loop = createFrameLoop();
    const step = vi.fn(() => true);

    loop.run(step);
    loop.stop();
    loop.stop();
    vi.advanceTimersByTime(FRAME_MS * 2);

    expect(step).not.toHaveBeenCalled();
  });
});
