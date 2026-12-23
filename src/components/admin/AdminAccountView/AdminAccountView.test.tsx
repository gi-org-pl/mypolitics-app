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

const NO_ACTIVITY = {
  kind: "ready" as const,
  page: { items: [], page: 1, totalPages: 0 },
};

const setup = (props: Partial<AdminAccountViewProps> = {}) => {
  const handlers = {
    onRetry: vi.fn(),
    onOpen: vi.fn(),
    onHistoryPageChange: vi.fn(),
    onHistoryRetry: vi.fn(),
    onSignInsPageChange: vi.fn(),
    onSignInsRetry: vi.fn(),
    onSessionsPageChange: vi.fn(),
    onSessionsRetry: vi.fn(),
  };

  renderWithI18n(
    <MemoryRouter>
      <AdminAccountView
        state={READY}
        history={HISTORY}
        signIns={NO_ACTIVITY}
        sessions={NO_ACTIVITY}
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

    it("stands still under reduced motion", () => {
      setup({ state: { kind: "loading" } });

      for (const bar of screen.getByLabelText("Wczytujemy konto").children) {
        expect(bar).toHaveClass("animate-pulse", "motion-reduce:animate-none");
      }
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

  describe("given sign-ins and sessions", () => {
    it("lists each in its own region", () => {
      setup({
        signIns: {
          kind: "ready",
          page: {
            items: [{ method: "google", signedInAt: "2026-12-05T13:03:00Z" }],
            page: 1,
            totalPages: 1,
          },
        },
        sessions: {
          kind: "ready",
          page: {
            items: [
              {
                id: "s1",
                method: "password",
                expiresAt: "2026-12-31T10:00:00Z",
              },
            ],
            page: 1,
            totalPages: 1,
          },
        },
      });

      expect(
        screen.getByRole("region", { name: "Ostatnie logowania" }).textContent,
      ).toContain("Google");
      expect(
        screen.getByRole("region", { name: "Aktywne sesje" }).textContent,
      ).toContain("Hasło");
    });
  });

  describe("given sign-ins that could not be read", () => {
    it("offers their own retry", () => {
      const { onSignInsRetry, onSessionsRetry } = setup({
        signIns: { kind: "failed" },
      });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onSignInsRetry).toHaveBeenCalledTimes(1);
      expect(onSessionsRetry).not.toHaveBeenCalled();
    });
  });

  describe("given sessions that could not be read", () => {
    it("offers their own retry", () => {
      const { onSessionsRetry } = setup({ sessions: { kind: "failed" } });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onSessionsRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("given more pages of sign-ins and of sessions", () => {
    it("changes the page of the list it was chosen in", () => {
      const { onSignInsPageChange, onSessionsPageChange } = setup({
        signIns: {
          kind: "ready",
          page: {
            items: [{ method: "google", signedInAt: "2026-12-05T13:03:00Z" }],
            page: 1,
            totalPages: 2,
          },
        },
        sessions: {
          kind: "ready",
          page: {
            items: [{ id: "s1", expiresAt: "2026-12-31T10:00:00Z" }],
            page: 1,
            totalPages: 2,
          },
        },
      });

      const [signInPages, sessionPages] = screen.getAllByRole("button", {
        name: /2/,
      });

      fireEvent.click(signInPages);
      fireEvent.click(sessionPages);

      expect(onSignInsPageChange).toHaveBeenCalledWith(2);
      expect(onSessionsPageChange).toHaveBeenCalledWith(2);
    });
  });
});
