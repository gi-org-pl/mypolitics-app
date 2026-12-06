import { fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SignInPanel } from "./SignInPanel";
import type { SignInPanelProps } from "./SignInPanel.types";

const HEADING = "Zaloguj się";
const LINE = "Stwórz własny quiz na myPolitics!";

const renderPanel = (props: Partial<SignInPanelProps> = {}) => {
  const handlers = {
    onProviderSelect: vi.fn(),
    onPasswordSubmit: vi.fn(),
    onResend: vi.fn(),
    onLeave: vi.fn(),
  };

  renderWithI18n(
    <MemoryRouter>
      <SignInPanel
        heading={HEADING}
        description={LINE}
        view={{ kind: "choose" }}
        termsHref="/terms"
        privacyHref="/privacy"
        signUpHref="/sign-up"
        passwordResetHref="/password-reset"
        {...handlers}
        {...props}
      />
    </MemoryRouter>,
  );

  return handlers;
};

const button = (name: string) => screen.getByRole("button", { name });

const fillIn = () => {
  fireEvent.change(screen.getByLabelText("E-mail"), {
    target: { value: "ala.nowak@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Hasło"), {
    target: { value: "sekret" },
  });
};

describe("SignInPanel", () => {
  describe("given the choose view", () => {
    it("shows the heading, the line, Google and the password form", () => {
      renderPanel();

      expect(
        screen.getByRole("heading", { level: 2, name: HEADING }),
      ).toBeInTheDocument();
      expect(screen.getByText(LINE)).toBeInTheDocument();
      expect(button("Kontynuuj z Google")).toBeEnabled();
      expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
      expect(screen.getByLabelText("Hasło")).toBeInTheDocument();
      expect(button("Zaloguj się")).toBeEnabled();
    });

    it("hands the pressed provider over", () => {
      const { onProviderSelect } = renderPanel();

      fireEvent.click(button("Kontynuuj z Google"));

      expect(onProviderSelect).toHaveBeenCalledWith("google");
    });

    it("hands the address and the password over", () => {
      const { onPasswordSubmit } = renderPanel();

      fillIn();
      fireEvent.click(button("Zaloguj się"));

      expect(onPasswordSubmit).toHaveBeenCalledWith({
        email: "ala.nowak@example.com",
        password: "sekret",
      });
    });

    it("links the registration and a new password", () => {
      renderPanel();

      expect(screen.getByText("Nie masz konta?")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Załóż konto" })).toHaveAttribute(
        "href",
        "/sign-up",
      );
      expect(
        screen.getByRole("link", { name: "Nie pamiętasz hasła?" }),
      ).toHaveAttribute("href", "/password-reset");
    });

    it("tells the parent when the person leaves for another page", () => {
      const { onLeave } = renderPanel();

      fireEvent.click(screen.getByRole("link", { name: "Załóż konto" }));
      fireEvent.click(
        screen.getByRole("link", { name: "Nie pamiętasz hasła?" }),
      );

      expect(onLeave).toHaveBeenCalledTimes(2);
    });

    it("opens the terms and the privacy policy in a new tab", () => {
      renderPanel();

      expect(screen.getByRole("link", { name: "Regulamin" })).toHaveAttribute(
        "target",
        "_blank",
      );
      expect(
        screen.getByRole("link", { name: "Polityka prywatności" }),
      ).toHaveAttribute("href", "/privacy");
    });

    it("shows no notice and no close button", () => {
      renderPanel();

      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Zamknij" }),
      ).not.toBeInTheDocument();
    });

    it("can stand as the heading of a page", () => {
      renderPanel({ headingLevel: 1 });

      expect(
        screen.getByRole("heading", { level: 1, name: HEADING }),
      ).toBeInTheDocument();
    });
  });

  describe("given Google is waited for", () => {
    it("shows the waiting label on its busy button", () => {
      renderPanel({ view: { kind: "choose", waitingFor: "google" } });

      const waiting = button("Czekamy na Google…");

      expect(waiting).toHaveAttribute("aria-busy", "true");
      expect(waiting).not.toBeDisabled();
    });

    it("calls nothing when the button is pressed, and disables the form", () => {
      const { onProviderSelect } = renderPanel({
        view: { kind: "choose", waitingFor: "google" },
      });

      fireEvent.click(button("Czekamy na Google…"));

      expect(onProviderSelect).not.toHaveBeenCalled();
      expect(button("Zaloguj się")).toBeDisabled();
    });
  });

  describe("given the password sign-in is on its way", () => {
    it("disables Google and locks the fields", () => {
      renderPanel({ view: { kind: "choose", isSigningIn: true } });

      expect(button("Kontynuuj z Google")).toBeDisabled();
      expect(screen.getByLabelText("E-mail")).toBeDisabled();
    });
  });

  describe("given the Google sign-in was interrupted", () => {
    it("announces it and keeps Google available", () => {
      renderPanel({
        view: {
          kind: "choose",
          error: { kind: "cancelled", provider: "google" },
        },
      });

      expect(
        within(screen.getByRole("alert")).getByText("Logowanie przerwane"),
      ).toBeVisible();
      expect(button("Kontynuuj z Google")).toBeEnabled();
    });
  });

  describe("given an address not confirmed yet", () => {
    it("offers a new link", () => {
      const { onResend } = renderPanel({
        view: {
          kind: "choose",
          error: { kind: "email-not-verified", email: "ala@example.com" },
        },
      });

      fireEvent.click(button("Wyślij link ponownie"));

      expect(onResend).toHaveBeenCalledOnce();
    });
  });

  describe("given a new link was sent", () => {
    it("says where it went", () => {
      renderPanel({ view: { kind: "choose", sentTo: "ala@example.com" } });

      const notice = screen.getByRole("alert");
      expect(notice).toHaveTextContent("Wysłaliśmy nowy link");
      expect(notice).toHaveTextContent(
        "Sprawdź skrzynkę ala@example.com, również w spamie. Link będzie aktywny 24 godziny.",
      );
    });
  });
});
