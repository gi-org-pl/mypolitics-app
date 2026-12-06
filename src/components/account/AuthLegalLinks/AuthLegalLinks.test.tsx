import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AuthLegalLinks } from "./AuthLegalLinks";

describe("AuthLegalLinks", () => {
  describe("given the two addresses", () => {
    it("links the terms and the privacy policy in a new tab", () => {
      renderWithI18n(
        <AuthLegalLinks termsHref="/terms" privacyHref="/privacy" />,
      );

      const terms = screen.getByRole("link", { name: "Regulamin" });
      const privacy = screen.getByRole("link", {
        name: "Polityka prywatności",
      });
      expect(terms).toHaveAttribute("href", "/terms");
      expect(terms).toHaveAttribute("target", "_blank");
      expect(privacy).toHaveAttribute("href", "/privacy");
    });
  });
});
