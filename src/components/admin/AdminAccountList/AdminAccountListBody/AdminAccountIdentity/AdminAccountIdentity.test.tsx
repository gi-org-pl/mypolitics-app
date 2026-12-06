import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { AdminAccount } from "@/types/admin";

import { AdminAccountIdentity } from "./AdminAccountIdentity";

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "a",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-10-12",
};

describe("<AdminAccountIdentity />", () => {
  describe("given a name", () => {
    it("shows the name with the e-mail under it", () => {
      const { container } = render(<AdminAccountIdentity account={ACCOUNT} />);

      expect(container).toHaveTextContent("Ala Nowakala.nowak@example.com");
    });
  });

  describe("given no name", () => {
    it("shows the e-mail alone", () => {
      render(
        <AdminAccountIdentity account={{ ...ACCOUNT, name: undefined }} />,
      );

      expect(screen.getByText("ala.nowak@example.com")).toHaveClass(
        "font-bold",
      );
    });
  });
});
