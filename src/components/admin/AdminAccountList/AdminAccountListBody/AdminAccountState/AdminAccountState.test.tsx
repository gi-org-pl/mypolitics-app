import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { AdminAccount } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountState } from "./AdminAccountState";

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "a",
  email: "ala.nowak@example.com",
  roles: ["CREATOR"],
  status: "SUSPENDED",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-10-12",
};

describe("<AdminAccountState />", () => {
  describe("given a confirmed e-mail", () => {
    it("shows the status alone", () => {
      renderWithI18n(<AdminAccountState account={ACCOUNT} />);

      expect(screen.getByText("Zawieszone")).toBeInTheDocument();
      expect(
        screen.queryByText("Niepotwierdzony e-mail"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given an e-mail not confirmed yet", () => {
    it("marks it beside the status", () => {
      renderWithI18n(
        <AdminAccountState
          account={{ ...ACCOUNT, status: "ACTIVE", emailVerified: false }}
        />,
      );

      expect(screen.getByText("Aktywne")).toBeInTheDocument();
      expect(screen.getByText("Niepotwierdzony e-mail")).toBeInTheDocument();
    });
  });
});
