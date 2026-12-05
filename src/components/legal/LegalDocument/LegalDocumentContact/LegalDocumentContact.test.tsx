import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LEGAL_CONTACT_EMAIL } from "@/constants/legal";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LegalDocumentContact } from "./LegalDocumentContact";

describe("<LegalDocumentContact />", () => {
  describe("given any document", () => {
    it("invites questions and links the address to write to", () => {
      renderWithI18n(<LegalDocumentContact />);

      expect(screen.getByText("Masz pytania?")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: LEGAL_CONTACT_EMAIL }),
      ).toHaveAttribute("href", `mailto:${LEGAL_CONTACT_EMAIL}`);
    });
  });
});
