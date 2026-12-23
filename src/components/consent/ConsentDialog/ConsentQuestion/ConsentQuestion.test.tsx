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

    it("explains what cookies are", () => {
      renderWithConsent(<ConsentQuestion titleId="t" />, createConsentValue());

      expect(
        screen.getByText(/używa plików cookies \(tzw\. ciasteczek\)/),
      ).toBeInTheDocument();
    });

    it("offers the preferences, refusing and accepting, in the order of the desktop row", () => {
      renderWithConsent(<ConsentQuestion titleId="t" />, createConsentValue());

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual([
        "Ustawienia preferencji",
        "Odrzucam wszystkie",
        "Akceptuję wszystkie",
      ]);
    });

    it("reverses the column on a phone, so accepting all comes first there", () => {
      renderWithConsent(<ConsentQuestion titleId="t" />, createConsentValue());

      expect(
        screen.getByRole("button", { name: "Akceptuję wszystkie" })
          .parentElement,
      ).toHaveClass("flex-col-reverse", "md:flex-row");
    });
  });

  describe("given the two answers", () => {
    it("draws accepting and refusing alike", () => {
      renderWithConsent(<ConsentQuestion titleId="t" />, createConsentValue());

      expect(
        screen.getByRole("button", { name: "Odrzucam wszystkie" }).className,
      ).toBe(
        screen.getByRole("button", { name: "Akceptuję wszystkie" }).className,
      );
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
