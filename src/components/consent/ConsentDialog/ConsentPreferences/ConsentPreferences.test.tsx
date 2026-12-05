import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CONSENT_POLICY_PATH } from "@/constants/consent";
import type { ConsentCategory } from "@/types/consent";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";

import { ConsentPreferences } from "./ConsentPreferences";

const allowing = (analytics: boolean) =>
  createConsentValue({
    hasConsent: vi.fn(
      (category: ConsentCategory) => category === "necessary" || analytics,
    ),
  });

const renderPreferences = (analytics = false) => {
  const consent = allowing(analytics);

  renderWithConsent(<ConsentPreferences titleId="t" />, consent);

  return consent;
};

describe("<ConsentPreferences />", () => {
  describe("given a person who refused analytics", () => {
    it("shows the necessary switch on and locked, analytics off", () => {
      renderPreferences();

      expect(screen.getByRole("switch", { name: "Niezbędne" })).toBeChecked();
      expect(screen.getByRole("switch", { name: "Niezbędne" })).toBeDisabled();
      expect(
        screen.getByRole("switch", { name: "Analityczne" }),
      ).not.toBeChecked();
    });

    it("offers accepting the selection, refusing all and accepting all", () => {
      renderPreferences();

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual([
        "Akceptuję wybrane",
        "Odrzucam wszystkie",
        "Akceptuję wszystkie",
      ]);
    });
  });

  describe("given a person who allowed analytics", () => {
    it("starts with analytics on", () => {
      renderPreferences(true);

      expect(screen.getByRole("switch", { name: "Analityczne" })).toBeChecked();
    });
  });

  describe("when analytics is switched on and the selection accepted", () => {
    it("makes the selection the leading button, and saves analytics as allowed", () => {
      const consent = renderPreferences();
      const accept = screen.getByRole("button", { name: "Akceptuję wybrane" });

      expect(accept).not.toHaveClass("bg-gi-light-primary");
      fireEvent.click(screen.getByRole("switch", { name: "Analityczne" }));
      expect(accept).toHaveClass("bg-gi-light-primary");
      fireEvent.click(accept);

      expect(consent.save).toHaveBeenCalledWith({ analytics: true });
    });
  });

  describe("when refusing or accepting all", () => {
    it("refuses or accepts", () => {
      const consent = renderPreferences();

      fireEvent.click(
        screen.getByRole("button", { name: "Odrzucam wszystkie" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Akceptuję wszystkie" }),
      );

      expect(consent.rejectOptional).toHaveBeenCalledOnce();
      expect(consent.acceptAll).toHaveBeenCalledOnce();
    });
  });

  describe("when the link to the policy is followed", () => {
    it("closes the preferences without a choice", () => {
      const consent = renderPreferences();

      fireEvent.click(
        screen.getByRole("link", { name: "polityce prywatności" }),
      );

      expect(screen.getByRole("link")).toHaveAttribute(
        "href",
        CONSENT_POLICY_PATH,
      );
      expect(consent.closeSettings).toHaveBeenCalledOnce();
      expect(consent.save).not.toHaveBeenCalled();
    });
  });
});
