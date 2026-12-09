import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccountsOutcome } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountList } from "./AdminAccountList";

const LISTED: AdminAccountsOutcome = {
  kind: "listed",
  page: {
    accounts: [
      {
        id: "a1",
        email: "ala.nowak@example.com",
        name: "Ala Nowak",
        roles: ["CREATOR"],
        status: "ACTIVE",
        emailVerified: true,
        mfaEnabled: false,
        createdAt: "2026-03-04",
      },
    ],
    page: 1,
    pageSize: 20,
    totalCount: 1,
    totalPages: 1,
  },
};

const renderList = () => {
  const handlers = {
    onSearchChange: vi.fn(),
    onStatusChange: vi.fn(),
    onRoleChange: vi.fn(),
    onPageChange: vi.fn(),
    onRetry: vi.fn(),
  };

  renderWithI18n(
    <MemoryRouter>
      <AdminAccountList
        outcome={LISTED}
        isUpdating={false}
        filters={{ search: "", page: 1 }}
        {...handlers}
      />
    </MemoryRouter>,
  );

  return handlers;
};

const choose = (select: string, option: string) => {
  fireEvent.keyDown(screen.getByRole("button", { name: select }), {
    key: "Enter",
  });
  fireEvent.click(screen.getByRole("menuitemradio", { name: option }));
};

describe("<AdminAccountList />", () => {
  describe("when a search is typed", () => {
    it("passes it on", () => {
      const { onSearchChange } = renderList();

      fireEvent.change(
        screen.getByRole("searchbox", {
          name: "Szukaj konta po e-mailu lub imieniu",
        }),
        { target: { value: "nowak" } },
      );

      expect(onSearchChange).toHaveBeenCalledWith("nowak");
    });
  });

  describe("when a status is chosen", () => {
    it("passes it on", () => {
      const { onStatusChange } = renderList();

      choose("Status: Każdy status", "Zawieszone");

      expect(onStatusChange).toHaveBeenCalledWith("SUSPENDED");
    });
  });

  describe("when a role is chosen", () => {
    it("offers the roles the widest first and passes the one chosen on", () => {
      const { onRoleChange } = renderList();

      fireEvent.keyDown(
        screen.getByRole("button", { name: "Rola: Każda rola" }),
        {
          key: "Enter",
        },
      );

      expect(
        screen
          .getAllByRole("menuitemradio")
          .map(({ textContent }) => textContent),
      ).toEqual(["Każda rola", "Administrator", "Recenzent", "Autor"]);

      fireEvent.click(screen.getByRole("menuitemradio", { name: "Autor" }));

      expect(onRoleChange).toHaveBeenCalledWith("CREATOR");
    });
  });

  it("shows the accounts of the page", () => {
    renderList();

    expect(screen.getByRole("table")).toHaveTextContent(
      "ala.nowak@example.com",
    );
  });
});
