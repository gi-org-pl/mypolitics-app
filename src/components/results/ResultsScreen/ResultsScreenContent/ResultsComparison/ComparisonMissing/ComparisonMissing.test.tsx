import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ComparisonMissing } from "./ComparisonMissing";

describe("<ComparisonMissing />", () => {
  describe("given one person", () => {
    it("says whose result could not be read, as a status", () => {
      renderWithI18n(<ComparisonMissing names={["Znajomy C"]} />);

      expect(screen.getByRole("status")).toHaveTextContent(
        "Nie udało się wczytać wyniku: Znajomy C",
      );
    });
  });

  describe("given several people", () => {
    it("names them all", () => {
      renderWithI18n(<ComparisonMissing names={["Znajomy B", "Ola"]} />);

      expect(screen.getByRole("status")).toHaveTextContent(
        "Nie udało się wczytać wyniku: Znajomy B, Ola",
      );
    });
  });
});
