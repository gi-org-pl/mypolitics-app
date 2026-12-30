import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizLandingAboutSkeleton } from "./QuizLandingAboutSkeleton";
import { DESCRIPTION_LINES } from "./QuizLandingAboutSkeleton.constants";

describe("<QuizLandingAboutSkeleton />", () => {
  describe("while the quiz is on its way", () => {
    it("draws the lines of the description", () => {
      const { container } = render(<QuizLandingAboutSkeleton />);

      expect(container.querySelectorAll(".h-\\[1lh\\]")).toHaveLength(
        DESCRIPTION_LINES.length,
      );
    });
  });
});
