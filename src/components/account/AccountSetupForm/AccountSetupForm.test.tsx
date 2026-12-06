import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AccountSetupForm } from "./AccountSetupForm";
import type { AccountSetupFormProps } from "./AccountSetupForm.types";

const AGE = "Konto mogą założyć osoby, które mają ukończone 16 lat.";
const TERMS =
  "Żeby założyć konto, zaakceptuj Regulamin i Politykę prywatności.";

const renderForm = (props: Partial<AccountSetupFormProps> = {}) => {
  const handlers = { onSubmit: vi.fn(), onCancel: vi.fn() };

  renderWithI18n(
    <AccountSetupForm
      provider="google"
      termsHref="/terms"
      privacyHref="/privacy"
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const ageBox = () => screen.getByRole("checkbox", { name: /16 lat/ });
const termsBox = () =>
  screen.getByRole("checkbox", {
    name: "Akceptuję Regulamin i Politykę prywatności.",
  });
const done = () => screen.getByRole("button", { name: "Gotowe" });

describe("AccountSetupForm", () => {
  // The boxes stand in a form, where Athena's Checkbox measures a hidden
  // input with a ResizeObserver, which jsdom does not have.
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the step opens", () => {
    it("asks for the two declarations, with no name field and nothing focused", () => {
      renderForm();

      expect(
        screen.getByRole("heading", { name: "Prawie gotowe" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Zanim założymy konto, potwierdź dwie rzeczy."),
      ).toBeInTheDocument();
      expect(screen.queryByRole("textbox")).toBeNull();
      expect(ageBox()).not.toBeChecked();
      expect(termsBox()).not.toBeChecked();
      expect(document.body).toHaveFocus();
    });
  });

  describe("given both boxes are ticked", () => {
    it("hands over both declarations", () => {
      const { onSubmit } = renderForm();
      fireEvent.click(ageBox());
      fireEvent.click(termsBox());

      fireEvent.click(done());

      expect(onSubmit).toHaveBeenCalledWith({
        isAgeDeclared: true,
        hasAcceptedTerms: true,
      });
    });
  });

  describe("given nothing is ticked", () => {
    it("shows both messages, calls nothing and focuses the age box", () => {
      const { onSubmit } = renderForm();

      fireEvent.click(done());

      expect(onSubmit).not.toHaveBeenCalled();
      expect(screen.getByText(AGE)).toBeInTheDocument();
      expect(screen.getByText(TERMS)).toBeInTheDocument();
      expect(ageBox()).toHaveFocus();
    });
  });

  describe("given only the age is missing", () => {
    it("shows its message on the box and focuses it", () => {
      const { onSubmit } = renderForm();
      fireEvent.click(termsBox());

      fireEvent.click(done());

      expect(onSubmit).not.toHaveBeenCalled();
      expect(ageBox()).toHaveFocus();
      expect(ageBox()).toHaveAccessibleDescription(AGE);
      expect(screen.queryByText(TERMS)).not.toBeInTheDocument();
    });
  });

  describe("given only the terms are missing", () => {
    it("shows its message on the box and focuses it", () => {
      renderForm();
      fireEvent.click(ageBox());

      fireEvent.click(done());

      expect(termsBox()).toHaveFocus();
      expect(termsBox()).toHaveAccessibleDescription(TERMS);
    });
  });

  describe("given messages are shown", () => {
    it("takes each away as soon as its item is fixed", () => {
      renderForm();
      fireEvent.click(done());

      fireEvent.click(ageBox());

      expect(screen.queryByText(AGE)).not.toBeInTheDocument();
      expect(screen.getByText(TERMS)).toBeInTheDocument();
    });
  });

  describe("given the page is leaving for the provider", () => {
    it("makes the button busy and the step unchangeable", () => {
      const { onSubmit } = renderForm({ isWaiting: true });

      fireEvent.click(done());

      expect(done()).toHaveAttribute("aria-busy", "true");
      expect(onSubmit).not.toHaveBeenCalled();
      expect(ageBox()).toBeDisabled();
      expect(termsBox()).toBeDisabled();
      expect(screen.getByRole("button", { name: "Anuluj" })).toBeDisabled();
    });

    it("disables the close button as well", () => {
      renderForm({ isWaiting: true, onClose: vi.fn() });

      expect(screen.getByRole("button", { name: "Zamknij" })).toBeDisabled();
    });
  });

  describe("given the step", () => {
    it("calls onCancel on the cancel button", () => {
      const { onCancel } = renderForm();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onCancel).toHaveBeenCalledOnce();
    });

    it("opens the terms in a new tab without ticking the box", () => {
      renderForm();

      const terms = screen.getByRole("link", { name: "Regulamin" });
      fireEvent.click(terms);

      expect(terms).toHaveAttribute("target", "_blank");
      expect(termsBox()).not.toBeChecked();
    });

    it("names the provider in the privacy promise", () => {
      renderForm();

      expect(screen.getByText(/Dane z konta Google/)).toBeInTheDocument();
    });
  });
});
