import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QUIZ_GRID_LAYOUT_CLASS_NAMES } from "@/constants/quiz-card";

import { HOME_QUIZZES_STACK_CLASS_NAMES } from "../HomeQuizzes.constants";
import { HomeQuizzesTileSkeleton } from "./HomeQuizzesTileSkeleton";
import { PEEK_COUNT } from "./HomeQuizzesTileSkeleton.constants";

describe("<HomeQuizzesTileSkeleton />", () => {
  describe("while the quizzes are read", () => {
    it("draws a row with the stack for a phone and a tile with its pictures from the tablet up", () => {
      const { container } = render(<HomeQuizzesTileSkeleton />);
      const [row, tile] = Array.from(container.children);

      expect(container.children).toHaveLength(2);
      expect(row).toHaveClass(QUIZ_GRID_LAYOUT_CLASS_NAMES.row);
      expect(row.querySelectorAll(".size-11")).toHaveLength(
        HOME_QUIZZES_STACK_CLASS_NAMES.length,
      );
      expect(tile).toHaveClass(QUIZ_GRID_LAYOUT_CLASS_NAMES.tile);
      expect(tile.querySelectorAll(".size-11")).toHaveLength(PEEK_COUNT);
    });

    it("has nothing to press", () => {
      const { container } = render(<HomeQuizzesTileSkeleton />);

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).toBeNull();
    });
  });
});
