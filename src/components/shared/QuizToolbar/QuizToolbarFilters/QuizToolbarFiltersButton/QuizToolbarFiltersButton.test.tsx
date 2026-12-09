import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbarFiltersButton } from "./QuizToolbarFiltersButton";

describe("<QuizToolbarFiltersButton />", () => {
  describe("given no chosen option and closed filters", () => {
    it('is "Filtry", collapsed, without a count', () => {
      renderWithI18n(
        <QuizToolbarFiltersButton
          count={0}
          isOpen={false}
          controls="filters"
          onClick={vi.fn()}
        />,
      );

      const button = screen.getByRole("button", { name: "Filtry" });

      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).not.toHaveAttribute("aria-controls");
      expect(button).toHaveClass("bg-white");
    });
  });

  describe("given chosen options and open filters", () => {
    it("is filled, shows the count and points at the filters", () => {
      renderWithI18n(
        <QuizToolbarFiltersButton
          count={2}
          isOpen
          controls="filters"
          onClick={vi.fn()}
        />,
      );

      const button = screen.getByRole("button", { name: "Filtry, wybrane: 2" });

      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(button).toHaveAttribute("aria-controls", "filters");
      expect(button).toHaveClass("bg-gi-primary");
      expect(button).toHaveTextContent("Filtry2");
    });
  });

  describe("when it is pressed", () => {
    it("calls back", () => {
      const onClick = vi.fn();

      renderWithI18n(
        <QuizToolbarFiltersButton
          count={0}
          isOpen={false}
          controls="filters"
          onClick={onClick}
        />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
