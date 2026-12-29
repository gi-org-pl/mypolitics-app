import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type {
  AdminAccount,
  AdminAccountFilters,
  AdminAccountsOutcome,
} from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountListBody } from "./AdminAccountListBody";

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "a1",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-03-04",
};

const listed = (
  accounts: AdminAccount[],
  totalPages = 1,
): AdminAccountsOutcome => ({
  kind: "listed",
  page: {
    accounts,
    page: 1,
    pageSize: 20,
    totalCount: accounts.length,
    totalPages,
  },
});

const renderBody = (
  outcome: AdminAccountsOutcome | undefined,
  filters: AdminAccountFilters = { search: "", page: 1 },
  isUpdating = false,
) => {
  const handlers = { onPageChange: vi.fn(), onRetry: vi.fn() };

  renderWithI18n(
    <MemoryRouter>
      <AdminAccountListBody
        outcome={outcome}
        isUpdating={isUpdating}
        filters={filters}
        {...handlers}
      />
    </MemoryRouter>,
  );

  return handlers;
};

describe("<AdminAccountListBody />", () => {
  describe("while the first page is read", () => {
    it("shows grey rows", () => {
      renderBody(undefined);

      expect(
        screen.getByRole("list", { name: "Wczytujemy konta" }),
      ).toHaveAttribute("aria-busy", "true");
    });

    it("stands still under reduced motion", () => {
      renderBody(undefined);

      for (const bar of screen.getByLabelText("Wczytujemy konta").children) {
        expect(bar).toHaveClass("animate-pulse", "motion-reduce:animate-none");
      }
    });
  });

  describe("given a failure", () => {
    it("offers a retry", () => {
      const { onRetry } = renderBody({ kind: "failed" });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalled();
    });
  });

  describe("given accounts", () => {
    it("shows them as a table and as rows, one of which the width hides", () => {
      renderBody(listed([ACCOUNT]));

      expect(screen.getByRole("table")).toHaveTextContent("Ala Nowak");
      expect(screen.getAllByRole("listitem")).toHaveLength(1);
      expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    });
  });

  describe("given more than one page", () => {
    it("offers the pages", () => {
      const { onPageChange } = renderBody(listed([ACCOUNT], 2));

      fireEvent.click(screen.getByRole("button", { name: "2" }));

      expect(
        screen.getByRole("navigation", { name: "Strony listy kont" }),
      ).toBeInTheDocument();
      expect(onPageChange).toHaveBeenCalledWith(2);
    });
  });

  describe("while the next page is read", () => {
    it("keeps the last one, faded and marked as busy", () => {
      renderBody(listed([ACCOUNT]), { search: "", page: 2 }, true);

      const table = screen.getByRole("table");

      expect(table.closest("[aria-busy]")).toHaveAttribute("aria-busy", "true");
      expect(table.closest("[aria-busy]")).toHaveClass("opacity-60");
    });
  });

  describe("given no account", () => {
    it("says there are none", () => {
      renderBody(listed([]));

      expect(screen.getByText("Brak kont")).toBeInTheDocument();
    });

    it.each<AdminAccountFilters>([
      { search: "zzz", page: 1 },
      { search: "", status: "SUSPENDED", page: 1 },
      { search: "", role: "REVIEWER", page: 1 },
    ])("says none matches when filtered (%o)", (filters) => {
      renderBody(listed([]), filters);

      expect(screen.getByText("Żadne konto nie pasuje")).toBeInTheDocument();
    });
  });
});
