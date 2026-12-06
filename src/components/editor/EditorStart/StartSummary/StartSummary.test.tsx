import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { DraftPartCounts } from "../EditorStart.types";
import { StartSummary } from "./StartSummary";

const COUNTS: DraftPartCounts = {
  questions: 12,
  categories: 3,
  orientations: 20,
  axes: 0,
  resultModules: 8,
  language: "pl",
};

const ROWS = [
  "Pytania",
  "Kategorie",
  "Orientacje",
  "Osie",
  "Moduły wyników",
  "Język",
];

const rowValue = (name: string) => {
  const term = screen.getByText(name, { selector: "dt span" }).closest("dt");

  return term?.nextElementSibling?.textContent;
};

describe("<StartSummary />", () => {
  describe("given counts", () => {
    it("is 'Nowy quiz dostanie' with every number and the language", () => {
      renderWithI18n(<StartSummary counts={COUNTS} />);

      const region = screen.getByRole("region", { name: "Nowy quiz dostanie" });

      expect(
        within(region).getByRole("heading", { name: "Nowy quiz dostanie" }),
      ).toBeInTheDocument();
      expect(rowValue("Pytania")).toBe("12");
      expect(rowValue("Kategorie")).toBe("3");
      expect(rowValue("Orientacje")).toBe("20");
      expect(rowValue("Osie")).toBe("0");
      expect(rowValue("Moduły wyników")).toBe("8");
      expect(rowValue("Język")).toBe("polski");
    });

    it("lists the rows in the one order of every way", () => {
      renderWithI18n(<StartSummary counts={COUNTS} />);

      expect(
        screen.getAllByRole("term").map((term) => term.firstChild?.textContent),
      ).toEqual(ROWS);
    });
  });

  describe("given no counts", () => {
    it("is 'Podgląd szkicu' with a dash in every row", () => {
      renderWithI18n(<StartSummary />);

      expect(
        screen.getByRole("region", { name: "Podgląd szkicu" }),
      ).toBeInTheDocument();
      for (const name of ROWS) {
        expect(rowValue(name)).toBe("-");
      }
    });
  });
});
