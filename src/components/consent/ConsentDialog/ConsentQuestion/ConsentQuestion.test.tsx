import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CONSENT_POLICY_PATH } from "@/constants/consent";
import { PATHS } from "@/constants/paths";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";

import { ConsentQuestion } from "./ConsentQuestion";

describe("<ConsentQuestion />", () => {
  describe("given a person who has not chosen", () => {
    it("asks under its title, with the id it was given", () => {
      renderWithConsent(<ConsentQuestion titleId="t" />, createConsentValue());

      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "Cenimy Twoją prywatność",
        }),
      ).toHaveAttribute("id", "t");
    });

    it("links the privacy policy and the foundation, and names its address", () => {
      renderWithConsent(<ConsentQuestion titleId="t" />, createConsentValue());

      expect(
        screen.getByRole("link", { name: "polityce prywatności" }),
      ).toHaveAttribute("href", CONSENT_POLICY_PATH);
      expect(
        screen.getByRole("link", { name: "Fundacja Generacja Innowacja" }),
      ).toHaveAttribute("href", PATHS.generacjaInnowacja);
      expect(
        screen.getByText(/ul\. Twarda 18, 00-105 Warszawa/),
      ).toBeInTheDocument();
    });

    it("offers accepting, refusing and the preferences, in that order", () => {
      renderWithConsent(<ConsentQuestion titleId="t" />, createConsentValue());

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual([
        "Akceptuję wszystkie",
        "Odrzucam wszystkie",
        "Ustawienia preferencji",
      ]);
    });
  });

  describe("when a button is pressed", () => {
    it("accepts, refuses or opens the preferences", () => {
      const consent = createConsentValue();

      renderWithConsent(<ConsentQuestion titleId="t" />, consent);
      fireEvent.click(
        screen.getByRole("button", { name: "Akceptuję wszystkie" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Odrzucam wszystkie" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Ustawienia preferencji" }),
      );

      expect(consent.acceptAll).toHaveBeenCalledOnce();
      expect(consent.rejectOptional).toHaveBeenCalledOnce();
      expect(consent.openSettings).toHaveBeenCalledOnce();
    });
  });
});
