import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbarFilters } from "./QuizToolbarFilters";

const CLOCK = { kind: "clock" as const, minutes: 10, color: "#0092B8" };

const renderFilters = (onChange = vi.fn()) => {
  renderWithI18n(
    <QuizToolbarFilters
      filters={{
        ...DEFAULT_QUIZ_FILTERS,
        tags: ["history"],
        resultKinds: ["identity"],
      }}
      groups={{
        tags: [],
        resultKinds: [
          {
            value: "party",
            label: "Partie",
            icon: CLOCK,
            count: 8,
            isChosen: false,
          },
        ],
        lengths: [],
        sorts: [],
      }}
      resultCount={2}
      onChange={onChange}
    />,
  );

  return onChange;
};

const getButton = () =>
  screen.getByRole("button", { name: "Filtry, wybrane: 1" });

describe("<QuizToolbarFilters />", () => {
  describe("given a chosen option and a topic", () => {
    it("counts the option only, closed", () => {
      renderFilters();

      expect(getButton()).toHaveAttribute("aria-expanded", "false");
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("when an option is chosen in the sheet", () => {
    it("passes the change on and stays open", () => {
      const onChange = renderFilters();

      fireEvent.click(getButton());
      fireEvent.click(screen.getByRole("button", { name: /^Partie/ }));

      expect(onChange).toHaveBeenCalledWith({
        resultKinds: ["identity", "party"],
      });
      expect(
        screen.getByRole("dialog", { name: "Filtry" }),
      ).toBeInTheDocument();
    });
  });

  describe("when the main button of the sheet is pressed", () => {
    it("closes and gives the focus back to the button that opened it", () => {
      renderFilters();
      fireEvent.click(getButton());
      fireEvent.click(screen.getByRole("button", { name: "Pokaż 2 quizy" }));

      expect(screen.queryByRole("dialog")).toBeNull();
      expect(getButton()).toHaveFocus();
    });
  });

  describe("when Escape is pressed in the sheet", () => {
    it("closes", () => {
      renderFilters();
      fireEvent.click(getButton());
      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });
});
