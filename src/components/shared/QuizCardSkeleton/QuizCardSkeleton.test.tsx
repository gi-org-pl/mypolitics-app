import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  QUIZ_FEATURED_CLASS_NAME,
  QUIZ_ROW_CLASS_NAME,
  QUIZ_TILE_CLASS_NAME,
} from "@/constants/quiz-card";

import { QuizCardSkeleton } from "./QuizCardSkeleton";

const LAYOUTS = ["tile", "row", "featured"] as const;

describe("<QuizCardSkeleton />", () => {
  describe("given a layout", () => {
    it.each([
      ["tile", QUIZ_TILE_CLASS_NAME],
      ["row", QUIZ_ROW_CLASS_NAME],
      ["featured", QUIZ_FEATURED_CLASS_NAME],
    ] as const)("holds the place of the %s card", (layout, className) => {
      render(<QuizCardSkeleton layout={layout} />);

      expect(screen.getByTestId("quiz-card-skeleton")).toHaveClass(className);
    });

    it.each(LAYOUTS)(
      "as a %s has nothing to press and is hidden from assistive technology",
      (layout) => {
        const { container } = render(<QuizCardSkeleton layout={layout} />);

        expect(screen.getByTestId("quiz-card-skeleton")).toHaveAttribute(
          "aria-hidden",
          "true",
        );
        expect(
          container.querySelector("a, button, input, [tabindex]"),
        ).toBeNull();
      },
    );
  });

  describe("given its place in the list", () => {
    it.each(LAYOUTS)(
      "as a %s draws the same shapes every time, for the prerender and the browser",
      (layout) => {
        const first = render(<QuizCardSkeleton layout={layout} index={3} />);
        const second = render(<QuizCardSkeleton layout={layout} index={3} />);

        expect(second.container.innerHTML).toBe(first.container.innerHTML);
      },
    );

    it("draws a name of another length than its neighbour", () => {
      const first = render(<QuizCardSkeleton layout="tile" index={0} />);
      const second = render(<QuizCardSkeleton layout="tile" index={1} />);

      expect(first.container.querySelector(".w-11\\/12")).not.toBeNull();
      expect(second.container.querySelector(".w-11\\/12")).toBeNull();
    });
  });
});
