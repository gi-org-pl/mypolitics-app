import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { QUIZ_SORT_OPTIONS } from "@/constants/quiz-filters";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbarSort } from "./QuizToolbarSort";

const open = (name: string) =>
  fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });

describe("<QuizToolbarSort />", () => {
  describe("given an order", () => {
    it("names it on the control", () => {
      renderWithI18n(
        <QuizToolbarSort
          options={QUIZ_SORT_OPTIONS}
          value="newest"
          onChange={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Sortuj: Najnowsze" }),
      ).toHaveTextContent("Sortuj:Najnowsze");
    });
  });

  describe("when it is opened", () => {
    it("offers the orders of the list, the chosen one checked", () => {
      renderWithI18n(
        <QuizToolbarSort
          options={QUIZ_SORT_OPTIONS}
          value="recommended"
          onChange={vi.fn()}
        />,
      );

      open("Sortuj: Polecane");

      const items = screen.getAllByRole("menuitemradio");

      expect(items.map(({ textContent }) => textContent)).toEqual([
        "Polecane",
        "Najpopularniejsze",
        "Najnowsze",
        "Najkrótsze",
      ]);
      expect(items[0]).toHaveAttribute("aria-checked", "true");
    });
  });

  describe("when another order is chosen", () => {
    it("passes it on", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <QuizToolbarSort
          options={QUIZ_SORT_OPTIONS}
          value="recommended"
          onChange={onChange}
        />,
      );
      open("Sortuj: Polecane");
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Najkrótsze" }),
      );

      expect(onChange).toHaveBeenCalledWith("shortest");
    });
  });
});
