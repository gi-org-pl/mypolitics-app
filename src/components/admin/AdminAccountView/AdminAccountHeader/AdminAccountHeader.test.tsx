import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccount } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountHeader } from "./AdminAccountHeader";
import type { AdminAccountHeaderProps } from "./AdminAccountHeader.types";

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

const SUSPENSION = {
  reason: "Spam w tytułach quizów.",
  createdAt: "2026-12-05T13:03:00.000Z",
};

const setup = (props: Partial<AdminAccountHeaderProps> = {}) => {
  const onOpen = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <AdminAccountHeader
        account={ACCOUNT}
        isOwn={false}
        onOpen={onOpen}
        {...props}
      />
    </MemoryRouter>,
  );

  return onOpen;
};

describe("<AdminAccountHeader />", () => {
  describe("given an active account", () => {
    it("shows the way back, who it is, its status and its step", () => {
      const onOpen = setup({ suspension: SUSPENSION });

      expect(
        screen.getByRole("link", { name: "Konta" }).getAttribute("href"),
      ).toBe("/admin/accounts");
      expect(screen.getByRole("link", { name: "Konta" })).toHaveClass(
        "hover:underline",
      );
      expect(screen.getByRole("heading", { name: "Ala Nowak" })).toBeTruthy();
      expect(screen.getByText("ala.nowak@example.com")).toBeTruthy();
      expect(screen.getByText("Aktywne")).toBeTruthy();
      expect(screen.queryByText(/Zawieszone od/)).toBeNull();

      fireEvent.click(screen.getByRole("button", { name: "Zawieś" }));

      expect(onOpen).toHaveBeenCalledWith("suspend");
    });
  });

  describe("given an account without a name", () => {
    it("is named by its e-mail, once", () => {
      setup({ account: { ...ACCOUNT, name: undefined } });

      expect(
        screen.getByRole("heading", { name: "ala.nowak@example.com" }),
      ).toBeTruthy();
      expect(screen.getAllByText("ala.nowak@example.com")).toHaveLength(1);
    });
  });

  describe("given a suspended account and its last suspension", () => {
    it("says since when and why, and offers to reinstate it", () => {
      setup({
        account: { ...ACCOUNT, status: "SUSPENDED" },
        suspension: SUSPENSION,
      });

      expect(screen.getByText("Zawieszone")).toBeTruthy();
      expect(screen.getByText(/Zawieszone od/)).toBeTruthy();
      expect(screen.getByText("Powód: Spam w tytułach quizów.")).toBeTruthy();
      expect(screen.getByRole("button", { name: "Przywróć" })).toBeTruthy();
    });
  });

  describe("given a suspended account whose suspension the history does not tell", () => {
    it("shows the status alone", () => {
      setup({ account: { ...ACCOUNT, status: "SUSPENDED" } });

      expect(screen.getByText("Zawieszone")).toBeTruthy();
      expect(screen.queryByText(/Zawieszone od/)).toBeNull();
    });
  });

  describe("given the admin's own account", () => {
    it("holds the steps", () => {
      setup({ isOwn: true });

      expect(
        (screen.getByRole("button", { name: "Zawieś" }) as HTMLButtonElement)
          .disabled,
      ).toBe(true);
    });
  });
});
