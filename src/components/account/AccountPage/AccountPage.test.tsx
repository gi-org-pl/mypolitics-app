import { act, fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { Account, AccountClient } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { AccountPage } from "./AccountPage";

const ACCOUNT = createAuthAccount({
  signedInWith: "password",
  termsAcceptedAt: "2026-10-01",
});

// Athena's Modal leaves the page when its closing transition ends, which
// jsdom never plays.
const closeTransition = () => {
  const overlay = screen.queryByRole("dialog")?.parentElement;

  if (overlay) fireEvent.transitionEnd(overlay);
};

const renderPage = ({
  account = ACCOUNT,
  quizzes = { count: 3 },
  signOutEverywhere = vi.fn().mockResolvedValue({ kind: "done" }),
}: {
  account?: Account;
  quizzes?: { count?: number } | null;
  signOutEverywhere?: AccountClient["signOutEverywhere"];
} = {}) =>
  renderWithSession(
    <MemoryRouter>
      <AccountPage account={account} quizzes={quizzes ?? undefined} />
    </MemoryRouter>,
    createSessionValue({
      session: { status: "signed-in", account },
      client: createFakeAuthClient({ signOutEverywhere }),
    }),
  );

describe("<AccountPage />", () => {
  describe("given a signed-in account", () => {
    it("is headed by the name, with the initials and the address", () => {
      renderPage();

      const heading = screen.getByRole("heading", {
        level: 1,
        name: "Ala Nowak",
      });
      expect(heading).toBeVisible();
      expect(screen.getByText("AN")).toBeVisible();
    });

    it("has the groups of the design, in order", () => {
      renderPage();

      expect(
        screen
          .getAllByRole("heading", { level: 2 })
          .map((heading) => heading.textContent),
      ).toEqual(["Logowanie", "O Tobie", "Quizy i zasady"]);
    });

    it("has the rows of the name, the language, the quizzes and the terms", () => {
      renderPage();

      expect(screen.getByText("Imię w wiadomościach")).toBeVisible();
      expect(
        screen.getByRole("radiogroup", { name: "Język wiadomości" }),
      ).toBeVisible();
      expect(screen.getByText("3 quizy")).toBeVisible();
      expect(screen.getByText("Zaakceptowany 1.10.2026")).toBeVisible();
    });

    it("has no row of a setting whose dialog does not exist yet", () => {
      renderPage();

      for (const label of [
        "Hasło",
        "Logowanie dwuetapowe",
        "Kody zapasowe",
        "Usuń konto",
      ])
        expect(screen.queryByText(label)).not.toBeInTheDocument();
    });
  });

  describe("given a build without the editor", () => {
    it("has no row of the quizzes", () => {
      renderPage({ quizzes: null });

      expect(screen.queryByText("Moje quizy")).not.toBeInTheDocument();
      expect(screen.getByText("Regulamin")).toBeVisible();
    });
  });

  describe("given the sign-out on every device", () => {
    it("asks first, then ends the sessions and reads the session again", async () => {
      const signOutEverywhere = vi.fn().mockResolvedValue({ kind: "done" });
      const { value } = renderPage({ signOutEverywhere });

      fireEvent.click(
        screen.getByRole("button", { name: "Wyloguj ze wszystkich urządzeń" }),
      );
      const dialog = screen.getByRole("dialog");
      expect(signOutEverywhere).not.toHaveBeenCalled();

      await act(async () => {
        fireEvent.click(
          within(dialog).getByRole("button", { name: "Wyloguj wszędzie" }),
        );
      });

      expect(signOutEverywhere).toHaveBeenCalledOnce();
      expect(value.refresh).toHaveBeenCalledOnce();
      closeTransition();
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("closes the confirmation on Anuluj without signing out", () => {
      const signOutEverywhere = vi.fn();
      renderPage({ signOutEverywhere });

      fireEvent.click(
        screen.getByRole("button", { name: "Wyloguj ze wszystkich urządzeń" }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));
      closeTransition();

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(signOutEverywhere).not.toHaveBeenCalled();
    });
  });
});
