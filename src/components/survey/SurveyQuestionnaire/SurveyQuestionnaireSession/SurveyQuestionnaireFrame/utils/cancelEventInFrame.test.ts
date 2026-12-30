import type { SyntheticEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import { cancelEventInFrame } from "./cancelEventInFrame";

const createEvent = (frame: HTMLElement, target: HTMLElement) => {
  const preventDefault = vi.fn();
  const stopPropagation = vi.fn();

  return {
    event: {
      currentTarget: frame,
      target,
      preventDefault,
      stopPropagation,
    } as unknown as SyntheticEvent,
    preventDefault,
    stopPropagation,
  };
};

describe("cancelEventInFrame()", () => {
  it("cancels an event of an element inside the frame", () => {
    const frame = document.createElement("div");
    const button = frame.appendChild(document.createElement("button"));
    const { event, preventDefault, stopPropagation } = createEvent(
      frame,
      button,
    );

    cancelEventInFrame(event);

    expect(preventDefault).toHaveBeenCalledOnce();
    expect(stopPropagation).toHaveBeenCalledOnce();
  });

  it("leaves an event of an element drawn outside the frame", () => {
    const frame = document.createElement("div");
    const dialog = document.body.appendChild(document.createElement("div"));
    const { event, preventDefault, stopPropagation } = createEvent(
      frame,
      dialog,
    );

    cancelEventInFrame(event);

    expect(preventDefault).not.toHaveBeenCalled();
    expect(stopPropagation).not.toHaveBeenCalled();
  });
});
