import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { AdminAccount } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountRow } from "./AdminAccountRow";

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "a1",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR", "REVIEWER"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-03-04",
};

describe("<AdminAccountRow />", () => {
  it("leads to the account, with who it is, its status and roles", () => {
    renderWithI18n(
      <MemoryRouter>
        <ul>
          <AdminAccountRow account={ACCOUNT} />
        </ul>
      </MemoryRouter>,
    );

    const link = screen.getByRole("link");

    expect(link).toHaveAttribute("href", "/admin/accounts/a1");
    expect(link).toHaveTextContent(
      "Ala Nowakala.nowak@example.comAktywneRecenzent, Autor",
    );
  });
});
