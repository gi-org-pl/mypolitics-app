import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { EDU_SCENARIOS } from "@/constants/edu";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduScenarios } from "./EduScenarios";

describe("<EduScenarios />", () => {
  describe("given the four scenarios", () => {
    it("is a section named by its heading, with a card each in order", () => {
      renderWithI18n(
        <MemoryRouter>
          <EduScenarios
            cards={EDU_SCENARIOS.map((scenario) => ({ scenario }))}
          />
        </MemoryRouter>,
      );

      const section = screen.getByRole("region", {
        name: "Scenariusze lekcji",
      });

      expect(
        within(section)
          .getAllByRole("heading", { level: 3 })
          .map((heading) => heading.textContent),
      ).toEqual([
        "Polska i jej sąsiedzi",
        "Unia Europejska w praktyce",
        "Młodzi obywatele w gminie",
        "Quiz „Samorząd” przed konsultacjami",
      ]);
    });
  });
});
