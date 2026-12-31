import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SWEEP_STEP_MS } from "@/components/shared/SkeletonSweep/SkeletonSweep.constants";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizCardFeaturedSkeleton } from "./QuizCardFeaturedSkeleton";
import {
  DESCRIPTION_LINES,
  NAME_LINES,
  PICTURE_CIRCLES_CLASS_NAME,
  QUIZZES,
} from "./QuizCardFeaturedSkeleton.constants";

const [WITH_LOGO, WITH_NAME] = QUIZZES;

describe("<QuizCardFeaturedSkeleton />", () => {
  describe("given its place on the home page", () => {
    it("is sized by the texts of the quiz that comes there, unseen", () => {
      renderWithI18n(<QuizCardFeaturedSkeleton index={1} />);

      for (const text of [
        "Test polityczny lat 90.",
        WITH_NAME.description,
        "75",
        "57,5 tys.",
        "8 min",
      ]) {
        expect(screen.getByText(text)).toHaveClass("invisible");
      }
    });

    it("holds one line for a name drawn as a logo", () => {
      const { container } = renderWithI18n(
        <QuizCardFeaturedSkeleton index={0} />,
      );

      expect(screen.getByText(WITH_LOGO.description)).toHaveClass("invisible");
      expect(container.querySelectorAll(".h-\\[1lh\\]")).toHaveLength(
        1 + DESCRIPTION_LINES.length,
      );
    });

    it("has lines enough for a name that wraps", () => {
      const { container } = renderWithI18n(
        <QuizCardFeaturedSkeleton index={1} />,
      );

      expect(container.querySelectorAll(".h-\\[1lh\\]")).toHaveLength(
        NAME_LINES.length + DESCRIPTION_LINES.length,
      );
    });
  });

  it("draws the picture first and lights it before the text", () => {
    renderWithI18n(<QuizCardFeaturedSkeleton index={0} />);

    expect(
      screen.getByTestId("quiz-card-skeleton").firstElementChild
        ?.firstElementChild,
    ).toHaveClass(PICTURE_CIRCLES_CLASS_NAME);
    expect(
      screen
        .getAllByTestId("skeleton-sweep")
        .map((sweep) => sweep.style.animationDelay),
    ).toEqual(["0ms", `${SWEEP_STEP_MS}ms`]);
  });
});
