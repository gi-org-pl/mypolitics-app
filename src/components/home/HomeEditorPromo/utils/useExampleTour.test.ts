import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { loopingMotionStore } from "@/utils/looping-motion/loopingMotionStore";

import { EXAMPLE_REST_MS } from "../HomeEditorPromo.constants";
import { useExampleTour } from "./useExampleTour";

const renderTour = (isActive = true) =>
  renderHook((active: boolean) => useExampleTour(active), {
    initialProps: isActive,
  });

type Tour = ReturnType<typeof renderTour>["result"];

const endStory = (tour: Tour) =>
  act(() => tour.current.onStoryEnd(tour.current.id));

const rest = (ms = EXAMPLE_REST_MS) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

describe("useExampleTour()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given an active tour", () => {
    it("waits for the end of the story, then shows the next example a while later", () => {
      const { result } = renderTour();

      rest(60_000);
      expect(result.current.id).toBe("commune");

      endStory(result);
      rest(EXAMPLE_REST_MS - 1);
      expect(result.current.id).toBe("commune");

      rest(1);
      expect(result.current.id).toBe("class");
    });

    it("goes round and round", () => {
      const { result } = renderTour();
      const seen = [result.current.id];

      for (let turn = 0; turn < 4; turn += 1) {
        endStory(result);
        rest();
        seen.push(result.current.id);
      }

      expect(seen).toEqual(["commune", "class", "team", "friends", "commune"]);
    });
  });

  describe("given a visitor who may want to stop the tour", () => {
    it("is counted as looping movement, also while it stands still, until they end it", () => {
      const { result } = renderTour(false);

      expect(loopingMotionStore.count).toBe(1);

      act(() => result.current.stop());
      expect(loopingMotionStore.count).toBe(0);
    });
  });

  describe("when the visitor chooses an example", () => {
    it("shows it and stays there", () => {
      const { result } = renderTour();

      act(() => result.current.choose("friends"));
      endStory(result);
      rest(60_000);

      expect(result.current.id).toBe("friends");
    });
  });

  describe("when the visitor touches the example that is on", () => {
    it("stays with it", () => {
      const { result } = renderTour();

      endStory(result);
      act(() => result.current.stop());
      rest(60_000);

      expect(result.current.id).toBe("commune");
    });
  });

  describe("given a tour that is not active", () => {
    it("stands still, and goes on once it is active again", () => {
      const { result, rerender } = renderTour(false);

      endStory(result);
      rest(60_000);
      expect(result.current.id).toBe("commune");

      rerender(true);
      rest();
      expect(result.current.id).toBe("class");
    });
  });
});
