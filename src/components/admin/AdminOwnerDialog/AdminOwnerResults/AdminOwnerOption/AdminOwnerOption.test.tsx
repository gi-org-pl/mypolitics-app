import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccount } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminOwnerOption } from "./AdminOwnerOption";

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "acc-1",
  email: "jan.kowalski@example.com",
  name: "Jan Kowalski",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-10-12",
};

const button = () => screen.getByRole("button") as HTMLButtonElement;

describe("<AdminOwnerOption />", () => {
  describe("given an account with a name", () => {
    it("shows the name and the e-mail, and is chosen when pressed", () => {
      const onSelect = vi.fn();

      renderWithI18n(
        <AdminOwnerOption
          account={ACCOUNT}
          isSelected={false}
          onSelect={onSelect}
        />,
      );
      fireEvent.click(button());

      expect(button().textContent).toContain("Jan Kowalski");
      expect(button().textContent).toContain("jan.kowalski@example.com");
      expect(button().getAttribute("aria-pressed")).toBe("false");
      expect(onSelect).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an account without a name, chosen", () => {
    it("shows the e-mail once and is pressed", () => {
      renderWithI18n(
        <AdminOwnerOption
          account={{ ...ACCOUNT, name: undefined }}
          isSelected
          onSelect={vi.fn()}
        />,
      );

      expect(button().textContent).toBe("jan.kowalski@example.com");
      expect(button().getAttribute("aria-pressed")).toBe("true");
    });
  });

  describe("given an account with an unconfirmed e-mail", () => {
    it("cannot be chosen and says why", () => {
      renderWithI18n(
        <AdminOwnerOption
          account={{ ...ACCOUNT, emailVerified: false }}
          isSelected={false}
          onSelect={vi.fn()}
        />,
      );

      expect(button().disabled).toBe(true);
      expect(button().textContent).toContain("Niepotwierdzony e-mail");
    });
  });
});
