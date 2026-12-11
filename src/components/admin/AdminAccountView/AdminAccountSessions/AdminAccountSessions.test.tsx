import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountSessions } from "./AdminAccountSessions";

const handlers = { onPageChange: vi.fn(), onRetry: vi.fn() };

describe("<AdminAccountSessions />", () => {
  describe("given a session with a start and one without", () => {
    it("shows the way, the start and the end of the first, no start of the second", () => {
      renderWithI18n(
        <AdminAccountSessions
          state={{
            kind: "ready",
            page: {
              items: [
                {
                  id: "s1",
                  method: "google",
                  startedAt: "2026-12-05T13:03:00.000Z",
                  expiresAt: "2026-12-31T10:00:00.000Z",
                },
                {
                  id: "s2",
                  method: "password",
                  expiresAt: "2026-12-30T10:00:00.000Z",
                },
              ],
              page: 1,
              totalPages: 1,
            },
          }}
          {...handlers}
        />,
      );

      const [first, second] = screen.getAllByRole("listitem");

      expect(first.textContent).toContain("Google");
      expect(first.textContent).toContain("Od ");
      expect(first.textContent).toContain("Wygasa ");
      expect(first.querySelectorAll("time")).toHaveLength(2);
      expect(second.textContent).toContain("Hasło");
      expect(second.textContent).toContain("Początek nieznany");
      expect(second.querySelectorAll("time")).toHaveLength(1);
    });
  });

  describe("given none", () => {
    it("says that there is no active session", () => {
      renderWithI18n(
        <AdminAccountSessions
          state={{ kind: "ready", page: { items: [], page: 1, totalPages: 0 } }}
          {...handlers}
        />,
      );

      expect(screen.getByText("Brak aktywnych sesji")).toBeTruthy();
    });
  });
});
