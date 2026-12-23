import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import type { QuizFilters } from "@/types/quiz-filters";

import { QuizListActiveFilters } from "./QuizListActiveFilters";

const renderFilters = (filters: QuizFilters, count = 2) => {
  const handleChange = vi.fn();
  const handleClear = vi.fn();

  const { container } = render(
    <I18nProvider i18n={i18n}>
      <QuizListActiveFilters
        filters={filters}
        count={count}
        onChange={handleChange}
        onClear={handleClear}
      />
    </I18nProvider>,
  );

  return { container, handleChange, handleClear };
};

const CHOSEN: QuizFilters = {
  ...DEFAULT_QUIZ_FILTERS,
  resultKinds: ["identity", "party"],
  tags: ["history"],
  lengths: ["short"],
};

describe("<QuizListActiveFilters />", () => {
  describe("given no chosen option", () => {
    it("renders nothing, even with a search", () => {
      const { container } = renderFilters({
        ...DEFAULT_QUIZ_FILTERS,
        query: "lata",
      });

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given chosen options", () => {
    it("lists a chip per option, named with its group", () => {
      renderFilters(CHOSEN);

      const list = screen.getByRole("list", { name: "Wybrane filtry" });

      expect(
        within(list)
          .getAllByRole("button")
          .map((chip) => chip.textContent),
      ).toEqual([
        "Wynik: Tożsamość",
        "Wynik: Partie",
        "Temat: Historia",
        "Czas: do 10 min",
      ]);
    });

    it("shows how many quizzes the list holds", () => {
      renderFilters(CHOSEN, 2);

      expect(screen.getByText("2 quizy")).toBeInTheDocument();
    });

    it("says one quiz in the singular", () => {
      renderFilters(CHOSEN, 1);

      expect(screen.getByText("1 quiz")).toBeInTheDocument();
    });
  });

  describe("when a chip is pressed", () => {
    it("takes back only its option", () => {
      const { handleChange } = renderFilters(CHOSEN);

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń filtr Wynik: Partie" }),
      );

      expect(handleChange).toHaveBeenCalledWith({ resultKinds: ["identity"] });
    });

    it.each([
      ["Wynik: Partie", "Temat: Historia"],
      ["Czas: do 10 min", "Temat: Historia"],
    ])("moves the focus from %s to the chip beside it, %s", (pressed, next) => {
      renderFilters(CHOSEN);

      const chip = screen.getByRole("button", {
        name: `Usuń filtr ${pressed}`,
      });
      chip.focus();
      fireEvent.click(chip);

      expect(
        screen.getByRole("button", { name: `Usuń filtr ${next}` }),
      ).toHaveFocus();
    });
  });

  describe("when the only chip is pressed", () => {
    it("clears the options, as there is no other to focus", () => {
      const { handleClear } = renderFilters({
        ...DEFAULT_QUIZ_FILTERS,
        tags: ["history"],
      });

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń filtr Temat: Historia" }),
      );

      expect(handleClear).toHaveBeenCalledTimes(1);
    });
  });

  describe('when "Wyczyść filtry" is pressed', () => {
    it("takes every option back", () => {
      const { handleClear } = renderFilters(CHOSEN);

      fireEvent.click(screen.getByRole("button", { name: "Wyczyść filtry" }));

      expect(handleClear).toHaveBeenCalledTimes(1);
    });
  });
});
