import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { getLegalDocument } from "@/utils/legal/getLegalDocument";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import GdprPage from "./gdpr";

describe("<GdprPage />", () => {
  describe("given the address /gdpr", () => {
    it("shows the document under its title", () => {
      renderWithI18n(
        <MemoryRouter>
          <GdprPage />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("heading", {
          level: 1,
          name: "Jak przetwarzamy dane?",
        }),
      ).toBeInTheDocument();
    });

    it("shows every section of the document", () => {
      renderWithI18n(
        <MemoryRouter>
          <GdprPage />
        </MemoryRouter>,
      );

      for (const heading of getLegalDocument("gdpr").headings) {
        expect(
          screen.getByRole("heading", {
            level: heading.level,
            name: heading.text,
          }),
        ).toHaveAttribute("id", heading.id);
      }
    });
  });
});
