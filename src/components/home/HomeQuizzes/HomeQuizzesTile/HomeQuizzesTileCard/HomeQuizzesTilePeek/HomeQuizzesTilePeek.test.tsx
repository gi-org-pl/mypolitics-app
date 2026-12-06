import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeQuizzesTilePeek } from "./HomeQuizzesTilePeek";

const QUIZ = createCatalogueQuiz({ slug: "filozoficzny" });

describe("<HomeQuizzesTilePeek />", () => {
  describe("given pictures", () => {
    it("draws them small and hidden from assistive technology, under side fades", () => {
      const { container } = renderWithI18n(
        <HomeQuizzesTilePeek
          pictures={[
            { key: "a-0", quiz: QUIZ, offset: 2 },
            { key: "a-1", quiz: QUIZ, offset: 7 },
          ]}
        />,
      );

      const peek = screen.getByTestId("home-quizzes-tile-peek");

      expect(peek).toHaveAttribute("aria-hidden", "true");
      expect(peek).toHaveClass("h-8", "overflow-hidden");
      expect(container.querySelectorAll(".rounded-xl")).toHaveLength(2);
      expect(container.querySelectorAll(".from-gi-ash")).toHaveLength(2);
      // The picture of offset 2 of three orientations shows the third one.
      expect(container.querySelector("img")).toHaveAttribute("src", "/c.svg");
    });
  });
});
