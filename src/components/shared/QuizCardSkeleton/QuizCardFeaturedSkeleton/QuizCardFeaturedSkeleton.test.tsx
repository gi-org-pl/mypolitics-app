import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SWEEP_STEP_MS } from "@/components/shared/SkeletonSweep/SkeletonSweep.constants";

import { QuizCardFeaturedSkeleton } from "./QuizCardFeaturedSkeleton";
import {
  DESCRIPTION_LINES,
  PICTURE_CIRCLES_CLASS_NAME,
} from "./QuizCardFeaturedSkeleton.constants";

describe("<QuizCardFeaturedSkeleton />", () => {
  describe("given how much the featured cards hold", () => {
    it("draws the name, the description and the facts beside the picture", () => {
      const { container } = render(
        <QuizCardFeaturedSkeleton index={0} titleLines={1} chipCount={2} />,
      );

      expect(
        screen.getByTestId("quiz-card-skeleton").firstElementChild
          ?.firstElementChild,
      ).toHaveClass(PICTURE_CIRCLES_CLASS_NAME);
      expect(container.querySelectorAll(".h-\\[1lh\\]")).toHaveLength(
        1 + DESCRIPTION_LINES.length,
      );
      expect(container.querySelectorAll(".h-10")).toHaveLength(2);
    });

    it("lights the picture first and the text after it", () => {
      render(
        <QuizCardFeaturedSkeleton index={0} titleLines={1} chipCount={3} />,
      );

      expect(
        screen
          .getAllByTestId("skeleton-sweep")
          .map((sweep) => sweep.style.animationDelay),
      ).toEqual(["0ms", `${SWEEP_STEP_MS}ms`]);
    });
  });
});
