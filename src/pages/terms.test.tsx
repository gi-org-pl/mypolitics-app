import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { getLegalDocument } from "@/utils/legal/getLegalDocument";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import TermsPage from "./terms";

describe("<TermsPage />", () => {
  describe("given the address /terms", () => {
    it("shows the document under its title", () => {
      renderWithI18n(
        <MemoryRouter>
          <TermsPage />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Regulamin serwisu" }),
      ).toBeInTheDocument();
    });

    it("shows every section of the document", () => {
      renderWithI18n(
        <MemoryRouter>
          <TermsPage />
        </MemoryRouter>,
      );

      for (const heading of getLegalDocument("terms").headings) {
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
