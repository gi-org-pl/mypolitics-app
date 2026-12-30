import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  QUIZ_ABOUT_CLASS_NAME,
  QUIZ_EXAMPLES_CLASS_NAME,
} from "@/constants/quiz-landing-layout";

import { QuizLandingContentSkeleton } from "./QuizLandingContentSkeleton";

describe("<QuizLandingContentSkeleton />", () => {
  describe("while the quiz is on its way", () => {
    it("draws the first two sections of the page, hidden from assistive technology", () => {
      render(<QuizLandingContentSkeleton />);

      const content = screen.getByTestId("quiz-landing-content-skeleton");

      expect(content).toHaveAttribute("aria-hidden", "true");
      expect(content.children).toHaveLength(2);
      expect(content.children[0]).toHaveClass(QUIZ_ABOUT_CLASS_NAME);
      expect(content.children[1]).toHaveClass(QUIZ_EXAMPLES_CLASS_NAME);
    });

    it("has nothing to press", () => {
      const { container } = render(<QuizLandingContentSkeleton />);

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).toBeNull();
    });
  });
});
