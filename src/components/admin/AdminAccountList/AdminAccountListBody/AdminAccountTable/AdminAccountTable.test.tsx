import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { AdminAccount } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountTable } from "./AdminAccountTable";

// Fictional accounts.
const ACCOUNTS: AdminAccount[] = [
  {
    id: "a1",
    email: "ala.nowak@example.com",
    name: "Ala Nowak",
    roles: ["CREATOR", "ADMIN"],
    status: "ACTIVE",
    emailVerified: true,
    mfaEnabled: true,
    createdAt: "2026-03-04",
  },
  {
    id: "b2",
    email: "piotr.wisniewski@example.com",
    roles: ["CREATOR"],
    status: "SUSPENDED",
    emailVerified: false,
    mfaEnabled: false,
    createdAt: "2026-11-30",
  },
];

describe("<AdminAccountTable />", () => {
  it("shows each account as a row: who, roles, status and the day it was made", () => {
    renderWithI18n(
      <MemoryRouter>
        <AdminAccountTable accounts={ACCOUNTS} />
      </MemoryRouter>,
    );

    const rows = screen.getAllByRole("row");

    expect(
      within(rows[0])
        .getAllByRole("columnheader")
        .map(({ textContent }) => textContent),
    ).toEqual(["Konto", "Role", "Status", "Założone", ""]);
    expect(rows[1]).toHaveTextContent(
      "Ala Nowakala.nowak@example.comAdministrator, AutorAktywne4 marca 2026",
    );
    expect(rows[2]).toHaveTextContent(
      "piotr.wisniewski@example.comAutorZawieszoneNiepotwierdzony e-mail30 listopada 2026",
    );
  });

  it("leads from the name to the account, once for the keyboard", () => {
    renderWithI18n(
      <MemoryRouter>
        <AdminAccountTable accounts={ACCOUNTS} />
      </MemoryRouter>,
    );

    expect(
      screen.getAllByRole("link").map((link) => link.getAttribute("href")),
    ).toEqual(["/admin/accounts/a1", "/admin/accounts/b2"]);
  });
});
