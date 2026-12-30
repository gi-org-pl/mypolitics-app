import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PROMPT_ICON_CLASS_NAME } from "../QuizFinder.constants";
import { QuizFinderSkeleton } from "./QuizFinderSkeleton";
import { ANSWER_WIDTHS, ICON_COUNT } from "./QuizFinderSkeleton.constants";

describe("<QuizFinderSkeleton />", () => {
  describe("while the quizzes of the finder are read", () => {
    it("draws the question with its pictures and its answers, hidden from assistive technology", () => {
      const { container } = render(<QuizFinderSkeleton />);

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(
        Array.from(container.querySelectorAll("span")).filter(
          (span) => span.className === PROMPT_ICON_CLASS_NAME,
        ),
      ).toHaveLength(ICON_COUNT);
      expect(screen.getAllByTestId("quiz-finder-skeleton-answer")).toHaveLength(
        ANSWER_WIDTHS.length,
      );
    });

    it("has nothing to press", () => {
      const { container } = render(<QuizFinderSkeleton />);

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).toBeNull();
    });
  });
});
