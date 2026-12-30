import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MOTION_DURATION_MS } from "@/constants/motion";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { SkeletonSwap } from "./SkeletonSwap";

const toSwap = (isLoading: boolean) => (
  <SkeletonSwap isLoading={isLoading} skeleton={<span>shapes</span>}>
    <p>content</p>
  </SkeletonSwap>
);

const getSkeleton = () => screen.getByTestId("skeleton-swap-skeleton");
const querySkeleton = () => screen.queryByTestId("skeleton-swap-skeleton");

describe("<SkeletonSwap />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("while the content loads", () => {
    it("draws the skeleton alone", () => {
      render(toSwap(true));

      expect(getSkeleton()).toHaveTextContent("shapes");
      expect(screen.queryByText("content")).not.toBeInTheDocument();
    });
  });

  describe("given content that was there from the start", () => {
    it("draws no skeleton", () => {
      render(toSwap(false));

      expect(screen.getByText("content")).toBeInTheDocument();
      expect(querySkeleton()).not.toBeInTheDocument();
    });
  });

  describe("when the content arrives", () => {
    it("draws it at once, under the same skeleton on its way out", () => {
      const { rerender } = render(toSwap(true));
      const skeleton = getSkeleton();

      rerender(toSwap(false));

      expect(screen.getByText("content")).toBeInTheDocument();
      expect(getSkeleton()).toBe(skeleton);
      expect(skeleton).toHaveClass("pointer-events-none", "opacity-0");
      expect(skeleton).toHaveAttribute("aria-hidden", "true");
    });

    it("drops the skeleton once it has faded", () => {
      const { rerender } = render(toSwap(true));

      rerender(toSwap(false));
      act(() => vi.advanceTimersByTime(MOTION_DURATION_MS));

      expect(querySkeleton()).not.toBeInTheDocument();
    });

    it("drops the skeleton at once under reduced motion", () => {
      stubReducedMotion(true);
      const { rerender } = render(toSwap(true));

      rerender(toSwap(false));

      expect(screen.getByText("content")).toBeInTheDocument();
      expect(querySkeleton()).not.toBeInTheDocument();
    });
  });
});
