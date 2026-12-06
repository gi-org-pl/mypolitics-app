import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { EditorLoopFrame } from "../HomeEditorIllustration.types";
import { useIllustrationLoop } from "./useIllustrationLoop";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

// The illustration's sightings, reported by the test.
const stubIntersection = () => {
  const callbacks: Callback[] = [];

  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: Callback) {
        callbacks.push(callback);
      }

      observe() {}

      disconnect() {}
    },
  );

  return (isIntersecting: boolean) =>
    act(() => {
      for (const callback of callbacks) callback([{ isIntersecting }]);
    });
};

const Probe = ({ frame }: { frame?: EditorLoopFrame }) => {
  const loop = useIllustrationLoop(frame);

  return (
    <div ref={loop.ref}>
      <output>{loop.frame}</output>
      <span data-testid="placed">{String(loop.look.isPlaced)}</span>
    </div>
  );
};

const getFrame = () => screen.getByRole("status").textContent;
const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("useIllustrationLoop()", () => {
  let setInView: (isIntersecting: boolean) => void;

  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
    setInView = stubIntersection();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given it is on screen", () => {
    it("plays the loop", () => {
      render(<Probe />);
      setInView(true);

      advance(800);

      expect(getFrame()).toBe("lift");
    });
  });

  describe("given it is off screen", () => {
    it("rests", () => {
      render(<Probe />);

      advance(10_000);

      expect(getFrame()).toBe("rest");
    });
  });

  describe("when it leaves the screen in the middle of a run", () => {
    it("stops where it is", () => {
      render(<Probe />);
      setInView(true);
      // Each step is timed once the one before it is drawn.
      advance(800);
      advance(150);

      setInView(false);
      advance(10_000);

      expect(getFrame()).toBe("over");
    });
  });

  describe("given the tab is hidden", () => {
    it("rests", () => {
      vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
      render(<Probe />);
      setInView(true);

      advance(10_000);

      expect(getFrame()).toBe("rest");
    });
  });

  describe("given reduced motion", () => {
    it("shows the result of the drag and never moves", () => {
      stubReducedMotion(true);
      render(<Probe />);
      setInView(true);

      advance(10_000);

      expect(getFrame()).toBe("dropped");
      expect(screen.getByTestId("placed")).toHaveTextContent("true");
    });
  });

  describe("given a frame", () => {
    it("shows that frame and never moves", () => {
      render(<Probe frame="over" />);
      setInView(true);

      advance(10_000);

      expect(getFrame()).toBe("over");
    });
  });
});
