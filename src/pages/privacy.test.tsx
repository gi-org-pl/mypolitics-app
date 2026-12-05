import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { getLegalDocument } from "@/utils/legal/getLegalDocument";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import PrivacyPage from "./privacy";

describe("<PrivacyPage />", () => {
  describe("given the address /privacy", () => {
    it("shows the document under its title", () => {
      renderWithI18n(
        <MemoryRouter>
          <PrivacyPage />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Polityka prywatności" }),
      ).toBeInTheDocument();
    });

    it("shows every section of the document", () => {
      renderWithI18n(
        <MemoryRouter>
          <PrivacyPage />
        </MemoryRouter>,
      );

      for (const heading of getLegalDocument("privacy").headings) {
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
