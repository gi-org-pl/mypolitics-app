import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type {
  AccountAuditEntry,
  AdminAccountHistoryState,
} from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountHistory } from "./AdminAccountHistory";
import type { AdminAccountHistoryProps } from "./AdminAccountHistory.types";

const ENTRY: AccountAuditEntry = {
  id: "e1",
  action: "REINSTATED",
  actorAccountId: "a1",
  targetAccountId: "other",
  reason: "Wyjaśnione.",
  createdAt: "2026-12-05T13:03:00.000Z",
};

const ready = (
  entries: AccountAuditEntry[],
  totalPages = 1,
): AdminAccountHistoryState => ({
  kind: "ready",
  history: {
    entries,
    page: 1,
    totalPages,
    names: { other: "Jan Kowalski" },
    titles: {},
  },
});

const setup = (props: Partial<AdminAccountHistoryProps> = {}) => {
  const handlers = { onPageChange: vi.fn(), onRetry: vi.fn() };

  renderWithI18n(
    <MemoryRouter>
      <AdminAccountHistory
        state={ready([ENTRY])}
        accountId="a1"
        accountName="Ala Nowak"
        {...handlers}
        {...props}
      />
    </MemoryRouter>,
  );

  return handlers;
};

describe("<AdminAccountHistory />", () => {
  describe("while a page is read", () => {
    it("shows grey entries, busy", () => {
      setup({ state: { kind: "loading" } });

      expect(
        screen.getByLabelText("Wczytujemy historię").getAttribute("aria-busy"),
      ).toBe("true");
    });

    it("stands still under reduced motion", () => {
      setup({ state: { kind: "loading" } });

      for (const bar of screen.getByLabelText("Wczytujemy historię").children) {
        expect(bar).toHaveClass("animate-pulse", "motion-reduce:animate-none");
      }
    });
  });

  describe("given a page that could not be read", () => {
    it("offers a retry", () => {
      const { onRetry } = setup({ state: { kind: "failed" } });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an empty history", () => {
    it("says so, without pages", () => {
      setup({ state: ready([]) });

      expect(screen.getByText("Historia jest pusta")).toBeTruthy();
      expect(screen.queryByRole("navigation")).toBeNull();
    });
  });

  describe("given a page with an entry", () => {
    it("lists it with the names of both accounts", () => {
      setup();

      const item = screen.getByRole("listitem");

      expect(item.textContent).toContain("Przywrócono: Jan Kowalski");
      expect(item.textContent).toContain("przez Ala Nowak");
    });
  });

  describe("given more than one page", () => {
    it("offers the pages", () => {
      const { onPageChange } = setup({ state: ready([ENTRY], 3) });

      expect(
        screen.getByRole("navigation", { name: "Strony historii" }),
      ).toBeTruthy();

      fireEvent.click(screen.getByRole("button", { name: "2" }));

      expect(onPageChange).toHaveBeenCalledWith(2);
    });
  });
});
