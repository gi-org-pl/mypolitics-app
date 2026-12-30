import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { setMotionPaused } from "@/utils/motion/setMotionPaused";

import { SkeletonSweep } from "./SkeletonSweep";
import { SWEEP_STEP_MS, SWEEP_STEPS } from "./SkeletonSweep.constants";

const readDelay = () =>
  screen.getByTestId("skeleton-sweep").style.animationDelay;

describe("<SkeletonSweep />", () => {
  afterEach(() => {
    act(() => setMotionPaused(false));
  });

  describe("given its place among its neighbours", () => {
    it("starts a step after the one before", () => {
      render(<SkeletonSweep tone="light" index={2} />);

      expect(readDelay()).toBe(`${2 * SWEEP_STEP_MS}ms`);
    });

    it("starts from the beginning again after the last step", () => {
      render(<SkeletonSweep tone="light" index={SWEEP_STEPS} />);

      expect(readDelay()).toBe("0ms");
    });
  });

  describe("under reduced motion", () => {
    it("is hidden by the style sheet, so the first paint is still too", () => {
      render(<SkeletonSweep tone="dark" />);

      expect(screen.getByTestId("skeleton-sweep")).toHaveClass(
        "motion-reduce:hidden",
      );
    });
  });

  describe("after the stop-motion button", () => {
    it("is not there", () => {
      render(<SkeletonSweep tone="dark" />);

      act(() => setMotionPaused(true));

      expect(screen.queryByTestId("skeleton-sweep")).not.toBeInTheDocument();
    });
  });
});
