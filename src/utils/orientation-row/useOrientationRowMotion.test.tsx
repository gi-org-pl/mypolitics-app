import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useOrientationRowMotion } from "./useOrientationRowMotion";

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

// The card's sightings, reported by the test.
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

const Probe = ({
  count = 3,
  minMs,
  maxMs,
}: {
  count?: number;
  minMs?: number;
  maxMs?: number;
}) => {
  const { ref, step, handlers } = useOrientationRowMotion<HTMLAnchorElement>(
    count,
    { minMs, maxMs, random: () => 0 },
  );

  return (
    <a ref={ref} href="/quiz" {...handlers}>
      {`step ${step}`}
    </a>
  );
};

const getCard = () => screen.getByRole("link");
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("useOrientationRowMotion()", () => {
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

  describe("given a card on screen", () => {
    it("moves on after the drawn wait", () => {
      render(<Probe />);
      setInView(true);

      wait(4000);

      expect(getCard()).toHaveTextContent("step 1");
    });
  });

  describe("given a row with its own steady beat", () => {
    it("moves on after that beat", () => {
      render(<Probe minMs={2500} maxMs={2500} />);
      setInView(true);

      wait(2499);
      expect(getCard()).toHaveTextContent("step 0");

      wait(1);
      expect(getCard()).toHaveTextContent("step 1");
    });
  });

  describe("given a card off screen", () => {
    it("stands still", () => {
      render(<Probe />);

      wait(20_000);

      expect(getCard()).toHaveTextContent("step 0");
    });
  });

  describe("while a mouse points at the card", () => {
    it("stands still, and goes on once it leaves", () => {
      render(<Probe />);
      setInView(true);

      fireEvent.pointerEnter(getCard(), { pointerType: "mouse" });
      wait(20_000);
      expect(getCard()).toHaveTextContent("step 0");

      fireEvent.pointerLeave(getCard());
      wait(4000);
      expect(getCard()).toHaveTextContent("step 1");
    });
  });

  describe("while a finger is on the card", () => {
    it("goes on moving", () => {
      render(<Probe />);
      setInView(true);

      fireEvent.pointerEnter(getCard(), { pointerType: "touch" });
      wait(4000);

      expect(getCard()).toHaveTextContent("step 1");
    });
  });

  describe("while the card has the focus", () => {
    it("stands still, and goes on once it loses it", () => {
      render(<Probe />);
      setInView(true);

      fireEvent.focus(getCard());
      wait(20_000);
      expect(getCard()).toHaveTextContent("step 0");

      fireEvent.blur(getCard());
      wait(4000);
      expect(getCard()).toHaveTextContent("step 1");
    });
  });

  describe("while the tab is hidden", () => {
    it("stands still", () => {
      vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
      render(<Probe />);
      setInView(true);

      wait(20_000);

      expect(getCard()).toHaveTextContent("step 0");
      vi.restoreAllMocks();
    });
  });

  describe("given reduced motion", () => {
    it("never moves", () => {
      stubReducedMotion(true);
      render(<Probe />);
      setInView(true);

      wait(20_000);

      expect(getCard()).toHaveTextContent("step 0");
    });
  });
});
