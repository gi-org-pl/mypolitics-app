import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DifferenceFilter } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionFilter } from "./QuestionFilter";

const counts = {
  [DifferenceFilter.Difference]: 58,
  [DifferenceFilter.Agreement]: 44,
  [DifferenceFilter.All]: 102,
};

describe("<QuestionFilter />", () => {
  describe("given a filter", () => {
    it("shows the three filters with their counts, the chosen one pressed", () => {
      renderWithI18n(
        <QuestionFilter
          filter={DifferenceFilter.All}
          counts={counts}
          onChange={vi.fn()}
        />,
      );

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual(["Różnice 58", "Zgodne 44", "Wszystkie 102"]);
      expect(
        screen.getByRole("button", { name: "Wszystkie 102" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(
        screen.getByRole("group", { name: "Które pytania" }),
      ).toBeVisible();
    });
  });

  describe("when another filter is chosen", () => {
    it("says which", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <QuestionFilter
          filter={DifferenceFilter.All}
          counts={counts}
          onChange={onChange}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Różnice 58" }));

      expect(onChange).toHaveBeenCalledWith(DifferenceFilter.Difference);
    });
  });
});
