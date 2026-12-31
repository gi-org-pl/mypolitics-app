import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FIRST_PICTURE_MS } from "@/constants/how-it-works";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useStagedChoice } from "./useStagedChoice";

const Scene = () => {
  const { ref, value, pick } = useStagedChoice("first", "second");

  return (
    <div ref={ref}>
      <output>{value}</output>
      <button type="button" onClick={() => pick("first")}>
        pick
      </button>
    </div>
  );
};

const wait = () => act(() => vi.advanceTimersByTime(FIRST_PICTURE_MS * 2));

describe("useStagedChoice()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given a picture on screen", () => {
    it("shows the first one, then the second by itself", () => {
      render(<Scene />);
      expect(screen.getByRole("status")).toHaveTextContent("first");

      wait();
      expect(screen.getByRole("status")).toHaveTextContent("second");
    });
  });

  describe("given a picture that is not on screen yet", () => {
    it("waits with the first one", () => {
      vi.stubGlobal(
        "IntersectionObserver",
        class {
          observe() {}
          disconnect() {}
        },
      );
      render(<Scene />);
      wait();

      expect(screen.getByRole("status")).toHaveTextContent("first");
    });
  });

  describe("when the reader picks", () => {
    it("keeps what was picked", () => {
      render(<Scene />);
      wait();
      act(() => screen.getByRole("button").click());
      wait();

      expect(screen.getByRole("status")).toHaveTextContent("first");
    });
  });

  describe("given reduced motion", () => {
    it("shows the second one at once", () => {
      stubReducedMotion(true);
      render(<Scene />);

      expect(screen.getByRole("status")).toHaveTextContent("second");
    });
  });
});
