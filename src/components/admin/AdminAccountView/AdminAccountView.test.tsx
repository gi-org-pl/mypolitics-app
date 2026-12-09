import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type {
  AdminAccount,
  AdminAccountHistoryState,
  AdminAccountState,
} from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountView } from "./AdminAccountView";
import type { AdminAccountViewProps } from "./AdminAccountView.types";

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "a1",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: true,
  createdAt: "2026-03-04",
};

const READY: AdminAccountState = { kind: "ready", account: ACCOUNT };

const HISTORY: AdminAccountHistoryState = {
  kind: "ready",
  history: {
    entries: [
      {
        id: "e1",
        action: "MFA_RESET",
        actorAccountId: "admin",
        targetAccountId: "a1",
        reason: "Zgubiony telefon.",
        createdAt: "2026-12-05T13:03:00.000Z",
      },
    ],
    page: 1,
    totalPages: 1,
    names: { admin: "Jan Kowalski" },
    titles: {},
  },
};

const setup = (props: Partial<AdminAccountViewProps> = {}) => {
  const handlers = {
    onRetry: vi.fn(),
    onOpen: vi.fn(),
    onHistoryPageChange: vi.fn(),
    onHistoryRetry: vi.fn(),
  };

  renderWithI18n(
    <MemoryRouter>
      <AdminAccountView
        state={READY}
        history={HISTORY}
        isOwn={false}
        {...handlers}
        {...props}
      />
    </MemoryRouter>,
  );

  return handlers;
};

describe("<AdminAccountView />", () => {
  describe("while the account is read", () => {
    it("shows grey blocks, busy", () => {
      setup({ state: { kind: "loading" } });

      expect(
        screen.getByLabelText("Wczytujemy konto").getAttribute("aria-busy"),
      ).toBe("true");
    });
  });

  describe("given an account that could not be read", () => {
    it("offers a retry", () => {
      const { onRetry } = setup({ state: { kind: "failed" } });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no such account", () => {
    it("says so and leads back to the list", () => {
      setup({ state: { kind: "not-found" } });

      expect(screen.getByText("Nie ma takiego konta")).toBeTruthy();
      expect(
        screen
          .getByRole("link", { name: "Wróć do listy kont" })
          .getAttribute("href"),
      ).toBe("/admin/accounts");
    });
  });

  describe("given an account and its history", () => {
    it("shows its head, its facts and its history, and opens a step", () => {
      const { onOpen } = setup();

      expect(screen.getByRole("heading", { name: "Ala Nowak" })).toBeTruthy();
      expect(screen.getByText("Logowanie dwuetapowe")).toBeTruthy();
      expect(
        screen.getByRole("region", { name: "Historia" }).textContent,
      ).toContain("Wyłączono logowanie dwuetapowe");

      fireEvent.click(
        screen.getByRole("button", { name: "Wyłącz logowanie dwuetapowe" }),
      );

      expect(onOpen).toHaveBeenCalledWith("mfa-reset");
    });
  });

  describe("after a step", () => {
    it("says what it did", () => {
      setup({ notice: "suspend" });

      expect(screen.getByRole("status").textContent).toBe("Konto zawieszone.");
    });
  });

  describe("given a history that could not be read", () => {
    it("offers its own retry", () => {
      const { onHistoryRetry, onRetry } = setup({
        history: { kind: "failed" },
      });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onHistoryRetry).toHaveBeenCalledTimes(1);
      expect(onRetry).not.toHaveBeenCalled();
    });
  });
});
