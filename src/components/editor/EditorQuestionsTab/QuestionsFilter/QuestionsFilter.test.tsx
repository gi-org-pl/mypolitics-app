import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionsFilter } from "./QuestionsFilter";
import type { QuestionsFilterProps } from "./QuestionsFilter.types";

const CHIPS = [
  { id: "c1", name: "Transport", count: 2 },
  { id: "c2", name: "", count: 1 },
];

const renderFilter = (props: Partial<QuestionsFilterProps> = {}) => {
  const handlers = {
    onSearchChange: vi.fn(),
    onCategoryChange: vi.fn(),
    onOpenCategories: vi.fn(),
  };

  renderWithI18n(
    <QuestionsFilter
      filter={{ search: "", categoryId: null }}
      total={3}
      chips={CHIPS}
      canEditCategories
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const getChips = () =>
  within(screen.getByRole("group", { name: "Pokaż pytania" })).getAllByRole(
    "button",
  );

describe("<QuestionsFilter />", () => {
  describe("given a quiz with questions", () => {
    it("shows the search, 'Wszystkie' with the total and a chip per category", () => {
      renderFilter();

      expect(
        screen.getByRole("searchbox", { name: "Szukaj pytania" }),
      ).toHaveValue("");
      expect(getChips().map((chip) => chip.textContent)).toEqual([
        "Wszystkie3",
        "Transport2",
        "Kategoria bez nazwy1",
      ]);
      expect(getChips()[0]).toHaveAttribute("aria-pressed", "true");
      expect(getChips()[1]).toHaveAttribute("aria-pressed", "false");
      expect(screen.getByRole("button", { name: "Kategorie" })).toBeVisible();
    });
  });

  describe("given a chosen category", () => {
    it("presses its chip and not 'Wszystkie'", () => {
      renderFilter({ filter: { search: "", categoryId: "c1" } });

      expect(getChips().map((chip) => chip.ariaPressed)).toEqual([
        "false",
        "true",
        "false",
      ]);
    });
  });

  describe("when the search is typed", () => {
    it("hands the text over", () => {
      const { onSearchChange } = renderFilter();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "ścież" },
      });

      expect(onSearchChange).toHaveBeenCalledWith("ścież");
    });
  });

  describe("when a chip is clicked", () => {
    it("hands over its category, and null for 'Wszystkie'", () => {
      const { onCategoryChange } = renderFilter({
        filter: { search: "", categoryId: "c1" },
      });

      fireEvent.click(getChips()[2]);
      fireEvent.click(getChips()[0]);

      expect(onCategoryChange.mock.calls).toEqual([["c2"], [null]]);
    });
  });

  describe("when 'Kategorie' is clicked", () => {
    it("asks to open the categories", () => {
      const { onOpenCategories } = renderFilter();

      fireEvent.click(screen.getByRole("button", { name: "Kategorie" }));

      expect(onOpenCategories).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a quiz that waits for review", () => {
    it("has no 'Kategorie'", () => {
      renderFilter({ canEditCategories: false });

      expect(screen.queryByRole("button", { name: "Kategorie" })).toBeNull();
      expect(getChips()).toHaveLength(3);
    });
  });

  describe("given a quiz with no question", () => {
    it("has only the search", () => {
      renderFilter({ total: 0, chips: [] });

      expect(screen.getByRole("searchbox")).toBeVisible();
      expect(screen.queryByRole("group")).toBeNull();
      expect(screen.queryByRole("button")).toBeNull();
    });
  });
});
