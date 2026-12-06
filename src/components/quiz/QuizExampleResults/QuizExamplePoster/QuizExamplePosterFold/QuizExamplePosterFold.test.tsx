import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizExamplePosterFold } from "./QuizExamplePosterFold";

describe("<QuizExamplePosterFold />", () => {
  describe("when folded", () => {
    it("offers the whole result and says it is folded", () => {
      renderWithI18n(
        <QuizExamplePosterFold isExpanded={false} onToggle={vi.fn()} />,
      );

      expect(
        screen.getByRole("button", { name: "Pokaż cały wynik" }),
      ).toHaveAttribute("aria-expanded", "false");
    });
  });

  describe("when unfolded", () => {
    it("offers to show less, and toggles when pressed", () => {
      const onToggle = vi.fn();

      renderWithI18n(<QuizExamplePosterFold isExpanded onToggle={onToggle} />);
      fireEvent.click(screen.getByRole("button", { name: "Pokaż mniej" }));

      expect(onToggle).toHaveBeenCalledTimes(1);
    });
  });
});
