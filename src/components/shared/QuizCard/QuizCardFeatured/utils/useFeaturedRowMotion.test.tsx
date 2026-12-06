import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useFeaturedRowMotion } from "./useFeaturedRowMotion";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

const stubMedia = ({ isReduced = false, isPhone = false } = {}) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: query.includes("reduced-motion") ? isReduced : isPhone,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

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

  return () =>
    act(() => {
      for (const callback of callbacks) callback([{ isIntersecting: true }]);
    });
};

const Probe = () => {
  const { ref, handlers, shift, lead } =
    useFeaturedRowMotion<HTMLAnchorElement>(4);

  return (
    <a ref={ref} href="/quiz" {...handlers}>
      {`lead ${lead} offset ${shift.offset} ${shift.isShifting ? "moving" : "still"}`}
    </a>
  );
};

const getCard = () => screen.getByRole("link");
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("useFeaturedRowMotion()", () => {
  let showCard: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    showCard = stubIntersection();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given a wide screen", () => {
    it("brings in three places every 5 s, each movement taking 900 ms", () => {
      stubMedia();
      render(<Probe />);
      showCard();

      expect(getCard()).toHaveTextContent("lead 3 offset 0 still");

      wait(5000);
      expect(getCard()).toHaveTextContent("lead 3 offset 0 moving");

      wait(899);
      expect(getCard()).toHaveTextContent("moving");

      wait(1);
      expect(getCard()).toHaveTextContent("lead 3 offset 1 still");
    });
  });

  describe("given a phone", () => {
    it("brings in one place every 2.5 s, each movement taking 500 ms", () => {
      stubMedia({ isPhone: true });
      render(<Probe />);
      showCard();

      wait(2499);
      expect(getCard()).toHaveTextContent("lead 1 offset 0 still");

      wait(1);
      expect(getCard()).toHaveTextContent("moving");

      wait(500);
      expect(getCard()).toHaveTextContent("lead 1 offset 1 still");
    });
  });

  describe("given reduced motion", () => {
    it("never moves", () => {
      stubMedia({ isReduced: true });
      render(<Probe />);
      showCard();

      wait(20_000);

      expect(getCard()).toHaveTextContent("offset 0 still");
    });
  });
});
