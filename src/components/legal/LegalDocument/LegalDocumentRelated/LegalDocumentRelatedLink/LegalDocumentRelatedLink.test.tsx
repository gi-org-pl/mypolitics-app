import { msg } from "@lingui/core/macro";
import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LegalDocumentRelatedLink } from "./LegalDocumentRelatedLink";

describe("<LegalDocumentRelatedLink />", () => {
  describe("given a document", () => {
    it("links its name to its page, as a link in text", () => {
      renderWithI18n(
        <MemoryRouter>
          <ul>
            <LegalDocumentRelatedLink
              label={msg`Polityka prywatności`}
              href="/privacy"
            />
          </ul>
        </MemoryRouter>,
      );

      const link = screen.getByRole("link", { name: "Polityka prywatności" });

      expect(link).toHaveAttribute("href", "/privacy");
      expect(link).toHaveClass(...TEXT_LINK_CLASS_NAME.split(" "));
    });
  });
});
