import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CONSENT_POLICY_PATH } from "@/constants/consent";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";

import { ConsentBanner } from "./ConsentBanner";

const CHOICE = {
  version: "1.0",
  decidedAt: "2026-12-05T10:00:00.000Z",
  categories: { analytics: false },
};

describe("<ConsentBanner />", () => {
  describe("given a person who has not chosen", () => {
    it("asks about cookies in a named region, not in a dialog", () => {
      renderWithConsent(<ConsentBanner />, createConsentValue());

      expect(
        screen.getByRole("region", { name: "Pliki cookies" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("links to the cookies section of the privacy policy", () => {
      renderWithConsent(<ConsentBanner />, createConsentValue());

      expect(
        screen.getByRole("link", { name: "Więcej w polityce prywatności" }),
      ).toHaveAttribute("href", CONSENT_POLICY_PATH);
    });

    it("offers the settings, refusing and accepting", () => {
      renderWithConsent(<ConsentBanner />, createConsentValue());

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual(["Ustawienia", "Odrzucam opcjonalne", "Akceptuję wszystkie"]);
    });
  });

  describe("when the settings button is pressed", () => {
    it("opens the settings", () => {
      const consent = createConsentValue();

      renderWithConsent(<ConsentBanner />, consent);
      fireEvent.click(screen.getByRole("button", { name: "Ustawienia" }));

      expect(consent.openSettings).toHaveBeenCalledOnce();
    });
  });

  describe("given no reason to ask", () => {
    it.each([
      ["the stored choice is not read yet", { state: { status: "unknown" } }],
      [
        "the person has chosen",
        { state: { status: "decided", choice: CHOICE } },
      ],
      ["the settings are open", { isSettingsOpen: true }],
    ] as const)("shows nothing when %s", (_, overrides) => {
      const { container } = renderWithConsent(
        <ConsentBanner />,
        createConsentValue(overrides),
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
