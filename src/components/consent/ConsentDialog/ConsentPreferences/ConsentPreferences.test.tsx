import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { toAllCategories } from "@/utils/consent/toAllCategories";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";

import { ConsentPreferences } from "./ConsentPreferences";

const SCRIPTS = [
  "Ads by Google",
  "Google A/B Experiment",
  "Google Analytics 4",
  "Meta Pixel",
  "Hotjar",
  "Amplitude",
];

const renderPreferences = () => {
  const consent = createConsentValue();

  renderWithConsent(<ConsentPreferences titleId="t" />, consent);

  return consent;
};

describe("<ConsentPreferences />", () => {
  describe("given the preferences open", () => {
    it("lists the scripts of the legacy app, each switched off", () => {
      renderPreferences();

      const switches = screen.getAllByRole("switch");

      expect(
        switches.map((control) => control.getAttribute("aria-checked")),
      ).toEqual(SCRIPTS.map(() => "false"));
      for (const name of SCRIPTS) {
        expect(screen.getByRole("switch", { name })).toBeInTheDocument();
      }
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

  describe("when a script is switched on and the selection accepted", () => {
    it("makes the selection the leading button, and saves that script alone", () => {
      const consent = renderPreferences();
      const accept = screen.getByRole("button", { name: "Akceptuję wybrane" });

      expect(accept).not.toHaveClass("bg-gi-light-primary");
      fireEvent.click(
        screen.getByRole("switch", { name: "Google Analytics 4" }),
      );
      expect(accept).toHaveClass("bg-gi-light-primary");
      fireEvent.click(accept);

      expect(consent.save).toHaveBeenCalledWith({
        ...toAllCategories(false),
        ga4: true,
      });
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
});
