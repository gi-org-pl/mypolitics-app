import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FooterConsentButton } from "./FooterConsentButton";

describe("<FooterConsentButton />", () => {
  describe("given cookie consent around the footer", () => {
    it("opens the cookie settings", () => {
      const consent = createConsentValue();

      renderWithConsent(<FooterConsentButton />, consent);
      fireEvent.click(
        screen.getByRole("button", { name: "Ustawienia cookies" }),
      );

      expect(consent.openSettings).toHaveBeenCalledOnce();
    });

    it("shows keyboard focus as the shared outline", () => {
      renderWithConsent(<FooterConsentButton />, createConsentValue());

      expect(screen.getByRole("button")).toHaveClass(
        ...FOCUS_CLASS_NAME.split(" "),
      );
    });

    it("shows a short label that its accessible name contains", () => {
      renderWithConsent(<FooterConsentButton />, createConsentValue());

      const button = screen.getByRole("button");

      expect(button).toHaveTextContent("Cookies");
      expect(button).toHaveAccessibleName(/cookies/i);
    });

    it("is underlined under the pointer, as the links beside it", () => {
      renderWithConsent(<FooterConsentButton />, createConsentValue());

      expect(screen.getByRole("button")).toHaveClass("hover:underline");
    });
  });

  describe("given no cookie consent", () => {
    it("is left out", () => {
      const { container } = renderWithI18n(<FooterConsentButton />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
