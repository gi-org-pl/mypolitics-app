import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizEmptyState } from "./QuizEmptyState";

describe("<QuizEmptyState />", () => {
  describe("given a search that found nothing", () => {
    it("quotes the search", () => {
      renderWithI18n(<QuizEmptyState query=" kompas " onClear={vi.fn()} />);

      expect(
        screen.getByRole("heading", {
          level: 3,
          name: "Nie znaleźliśmy quizu „kompas”",
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Sprawdź pisownię albo poluzuj filtry."),
      ).toBeInTheDocument();
    });
  });

  describe("given filters that found nothing without a search", () => {
    it("says so without quoting", () => {
      renderWithI18n(<QuizEmptyState query="" onClear={vi.fn()} />);

      expect(
        screen.getByRole("heading", { name: "Nie znaleźliśmy takiego quizu" }),
      ).toBeInTheDocument();
    });
  });

  describe("when its button is pressed", () => {
    it("clears the search and the filters", () => {
      const onClear = vi.fn();

      renderWithI18n(<QuizEmptyState query="kompas" onClear={onClear} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Wyczyść wyszukiwanie i filtry" }),
      );

      expect(onClear).toHaveBeenCalledTimes(1);
    });
  });
});
