import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizFinderSkeleton } from "./QuizFinderSkeleton";
import { ANSWER_COUNT } from "./QuizFinderSkeleton.constants";

describe("<QuizFinderSkeleton />", () => {
  describe("while the quizzes of the finder are read", () => {
    it("draws the question and its answers, hidden from assistive technology", () => {
      const { container } = render(<QuizFinderSkeleton />);

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(container.querySelectorAll("span")).toHaveLength(2 + ANSWER_COUNT);
    });
  });
});
