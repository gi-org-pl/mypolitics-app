import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CategoryImportance } from "./CategoryImportance";

describe("<CategoryImportance />", () => {
  describe("given a preset value", () => {
    it("shows the four presets, labelled, with nothing else written", () => {
      renderWithI18n(<CategoryImportance value={1} onChange={vi.fn()} />);

      expect(screen.getByText("Znaczenie kategorii")).toBeTruthy();
      for (const text of ["¼×", "⅔×", "1×", "2×"]) {
        expect(screen.getByText(text)).toBeTruthy();
      }
      expect(screen.queryByTestId("category-importance-custom")).toBeNull();
    });
  });

  describe("when a preset is picked", () => {
    it("calls onChange with its value", () => {
      const onChange = vi.fn();

      renderWithI18n(<CategoryImportance value={1} onChange={onChange} />);
      fireEvent.click(screen.getByText("⅔×"));

      expect(onChange).toHaveBeenCalledWith(2 / 3);
    });
  });

  describe("given an imported value outside the presets", () => {
    it("writes it beside the control", () => {
      renderWithI18n(<CategoryImportance value={1.25} onChange={vi.fn()} />);

      expect(
        screen.getByTestId("category-importance-custom").textContent,
      ).toMatch(/^Teraz 1[.,]25×$/);
    });
  });

  describe("given a label of the caller", () => {
    it("shows it instead of the default", () => {
      renderWithI18n(
        <CategoryImportance value={2} onChange={vi.fn()} label="Waga" />,
      );

      expect(screen.getByText("Waga")).toBeTruthy();
    });
  });
});
