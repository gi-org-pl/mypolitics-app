import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { CONSENT_POLICY_PATH } from "@/constants/consent";
import type { ConsentCategory } from "@/types/consent";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";

import { ConsentSettingsForm } from "./ConsentSettingsForm";

const allowing = (analytics: boolean) =>
  createConsentValue({
    hasConsent: vi.fn(
      (category: ConsentCategory) => category === "necessary" || analytics,
    ),
  });

describe("<ConsentSettingsForm />", () => {
  describe("given a person who refused analytics", () => {
    it("shows the necessary category on and locked, analytics off", () => {
      renderWithConsent(<ConsentSettingsForm />, allowing(false));

      expect(screen.getByRole("checkbox", { name: "Niezbędne" })).toBeChecked();
      expect(
        screen.getByRole("checkbox", { name: "Niezbędne" }),
      ).toBeDisabled();
      expect(
        screen.getByRole("checkbox", { name: "Analityczne" }),
      ).not.toBeChecked();
    });

    it("links to the cookies section of the privacy policy", () => {
      renderWithConsent(<ConsentSettingsForm />, allowing(false));

      expect(
        screen.getByRole("link", { name: "Więcej w polityce prywatności" }),
      ).toHaveAttribute("href", CONSENT_POLICY_PATH);
    });
  });

  describe("when the link to the policy is followed", () => {
    it("closes the settings without a choice", () => {
      const consent = allowing(false);

      renderWithConsent(<ConsentSettingsForm />, consent);
      fireEvent.click(
        screen.getByRole("link", { name: "Więcej w polityce prywatności" }),
      );

      expect(consent.closeSettings).toHaveBeenCalledOnce();
      expect(consent.save).not.toHaveBeenCalled();
    });
  });

  describe("given a person who allowed analytics", () => {
    it("starts with analytics on", () => {
      renderWithConsent(<ConsentSettingsForm />, allowing(true));

      expect(
        screen.getByRole("checkbox", { name: "Analityczne" }),
      ).toBeChecked();
    });
  });

  describe("when analytics is switched on and the choice saved", () => {
    it("saves analytics as allowed", () => {
      const consent = allowing(false);

      renderWithConsent(<ConsentSettingsForm />, consent);
      fireEvent.click(screen.getByRole("checkbox", { name: "Analityczne" }));
      fireEvent.click(screen.getByRole("button", { name: "Zapisz wybór" }));

      expect(consent.save).toHaveBeenCalledWith({ analytics: true });
    });
  });

  describe("when the choice is saved as it is", () => {
    it("saves what the switches show", () => {
      const consent = allowing(true);

      renderWithConsent(<ConsentSettingsForm />, consent);
      fireEvent.click(screen.getByRole("button", { name: "Zapisz wybór" }));

      expect(consent.save).toHaveBeenCalledWith({ analytics: true });
    });
  });

  describe("given the buttons", () => {
    it("offers saving, refusing and accepting", () => {
      renderWithConsent(<ConsentSettingsForm />, allowing(false));

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual(["Zapisz wybór", "Odrzucam opcjonalne", "Akceptuję wszystkie"]);
    });
  });
});
