import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import type { QuizFilters } from "@/types/quiz-filters";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFilterSet } from "./QuizFilterSet";

const CLOCK = { kind: "clock" as const, minutes: 10, color: "#0092B8" };

const renderSet = (filters: Partial<QuizFilters> = {}) => {
  const onChange = vi.fn();
  const onDone = vi.fn();

  renderWithI18n(
    <QuizFilterSet
      filters={{ ...DEFAULT_QUIZ_FILTERS, ...filters }}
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
        lengths: [
          {
            value: "long",
            label: "20+ min",
            icon: CLOCK,
            count: 2,
            isChosen: true,
          },
        ],
        sorts: [
          { value: "popular", label: "Najpopularniejsze", isChosen: true },
          { value: "shortest", label: "Najkrótsze", isChosen: false },
        ],
      }}
      resultCount={2}
      onChange={onChange}
      onDone={onDone}
    />,
  );

  return { onChange, onDone };
};

describe("<QuizFilterSet />", () => {
  describe("given the options of the filters", () => {
    it("shows the result kinds, the lengths and the order, not the topics", () => {
      renderSet();

      expect(
        screen
          .getAllByRole("heading", { level: 3 })
          .map((heading) => heading.textContent),
      ).toEqual(["Wynik", "Czas", "Sortuj"]);
    });
  });

  describe("when an option is chosen", () => {
    it("adds it to its group", () => {
      const { onChange } = renderSet({ resultKinds: ["identity"] });

      fireEvent.click(screen.getByRole("button", { name: /^Partie/ }));

      expect(onChange).toHaveBeenCalledWith({
        resultKinds: ["identity", "party"],
      });
    });
  });

  describe("when a chosen length is pressed again", () => {
    it("takes it out", () => {
      const { onChange } = renderSet({ lengths: ["long"] });

      fireEvent.click(screen.getByRole("button", { name: /^20\+ min/ }));

      expect(onChange).toHaveBeenCalledWith({ lengths: [] });
    });
  });

  describe("when an order is chosen", () => {
    it("passes it on", () => {
      const { onChange } = renderSet();

      fireEvent.click(screen.getByRole("button", { name: "Najkrótsze" }));

      expect(onChange).toHaveBeenCalledWith({ sort: "shortest" });
    });
  });

  describe("when the choices are cleared", () => {
    it("takes back the choices of the set, not the search and the topic", () => {
      const { onChange } = renderSet({ query: "lata", tags: ["history"] });

      fireEvent.click(screen.getByRole("button", { name: "Wyczyść" }));

      expect(onChange).toHaveBeenCalledWith({
        resultKinds: [],
        lengths: [],
        sort: "popular",
      });
    });
  });

  describe("when the main button is pressed", () => {
    it("closes the set", () => {
      const { onDone } = renderSet();

      fireEvent.click(screen.getByRole("button", { name: "Pokaż 2 quizy" }));

      expect(onDone).toHaveBeenCalledTimes(1);
    });
  });
});
