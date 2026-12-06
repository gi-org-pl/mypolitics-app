import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MyQuizzesSkeleton } from "./MyQuizzesSkeleton";

describe("<MyQuizzesSkeleton />", () => {
  describe.each([
    ["card", "rounded-3xl"],
    ["row", "rounded-[20px]"],
  ] as const)("given the %s layout", (layout, shape) => {
    it("draws the shape for the eye only", () => {
      render(<MyQuizzesSkeleton layout={layout} />);

      const skeleton = screen.getByTestId("my-quizzes-skeleton");

      expect(skeleton).toHaveAttribute("aria-hidden", "true");
      expect(skeleton).toHaveClass(shape);
    });
  });
});
