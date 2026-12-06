import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeQuizzesTileStack } from "./HomeQuizzesTileStack";

const QUIZ = createCatalogueQuiz({ slug: "filozoficzny" });

describe("<HomeQuizzesTileStack />", () => {
  describe("given three pictures", () => {
    it("fans them out, hidden from assistive technology", () => {
      renderWithI18n(
        <HomeQuizzesTileStack
          pictures={[0, 1, 2].map((index) => ({
            key: `a-${index}`,
            quiz: QUIZ,
            offset: index,
          }))}
        />,
      );

      const stack = screen.getByTestId("home-quizzes-tile-stack");
      const places = Array.from(stack.children);

      expect(stack).toHaveAttribute("aria-hidden", "true");
      expect(places.map((place) => place.className)).toEqual([
        expect.stringContaining("left-0 top-2.5"),
        expect.stringContaining("left-4.5 top-1"),
        expect.stringContaining("left-9 top-2.5"),
      ]);
      expect(places[0]).toHaveClass("ring-2", "ring-gi-ash");
    });
  });
});
