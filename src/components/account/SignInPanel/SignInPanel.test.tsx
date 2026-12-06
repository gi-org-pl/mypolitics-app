import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SignInPanel } from "./SignInPanel";
import type { SignInPanelProps } from "./SignInPanel.types";

const HEADING = "Zaloguj się lub załóż konto";
const LINE =
  "Pierwsze logowanie zakłada konto, w którym tworzysz quizy. Quizy rozwiążesz bez logowania.";

const renderPanel = (props: Partial<SignInPanelProps> = {}) => {
  const handlers = {
    onProviderSelect: vi.fn(),
  };

  renderWithI18n(
    <SignInPanel
      heading={HEADING}
      description={LINE}
      view={{ kind: "choose" }}
      termsHref="/terms"
      privacyHref="/privacy"
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const button = (name: string) => screen.getByRole("button", { name });

describe("SignInPanel", () => {
  describe("given the choose view", () => {
    it("shows the heading, the line and Google, the only provider", () => {
      renderPanel();

      expect(
        screen.getByRole("heading", { level: 2, name: HEADING }),
      ).toBeInTheDocument();
      expect(screen.getByText(LINE)).toBeInTheDocument();
      expect(
        screen.getAllByRole("button").map((item) => item.textContent),
      ).toEqual(["Kontynuuj z Google"]);
    });

    it("hands the pressed provider over", () => {
      const { onProviderSelect } = renderPanel();

      fireEvent.click(button("Kontynuuj z Google"));

      expect(onProviderSelect).toHaveBeenCalledWith("google");
    });

    it("opens the terms and the privacy policy in a new tab", () => {
      renderPanel();

      const terms = screen.getByRole("link", { name: "Regulamin" });
      const privacy = screen.getByRole("link", {
        name: "Polityka prywatności",
      });

      expect(terms).toHaveAttribute("href", "/terms");
      expect(terms).toHaveAttribute("target", "_blank");
      expect(privacy).toHaveAttribute("href", "/privacy");
      expect(privacy).toHaveAttribute("target", "_blank");
    });

    it("shows no error and no close button", () => {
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

    it("calls nothing when the button is pressed", () => {
      const { onProviderSelect } = renderPanel({
        view: { kind: "choose", waitingFor: "google" },
      });

      fireEvent.click(button("Czekamy na Google…"));

      expect(onProviderSelect).not.toHaveBeenCalled();
    });
  });

  describe("given the Google window was closed", () => {
    it("announces that the sign-in was interrupted and keeps Google available", () => {
      renderPanel({
        view: {
          kind: "choose",
          error: { kind: "window-closed", provider: "google" },
        },
      });

      expect(
        within(screen.getByRole("alert")).getByText("Logowanie przerwane"),
      ).toBeVisible();
      expect(button("Kontynuuj z Google")).toBeEnabled();
    });
  });

  describe("given the app failed", () => {
    it("says that something went wrong", () => {
      renderPanel({ view: { kind: "choose", error: { kind: "failed" } } });

      expect(
        within(screen.getByRole("alert")).getByText("Coś poszło nie tak"),
      ).toBeVisible();
    });
  });
});
