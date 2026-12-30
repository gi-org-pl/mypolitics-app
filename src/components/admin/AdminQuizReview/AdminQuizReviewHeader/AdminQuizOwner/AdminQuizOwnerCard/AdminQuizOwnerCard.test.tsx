import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizOwnerCard } from "./AdminQuizOwnerCard";
import type { AdminQuizOwnerCardProps } from "./AdminQuizOwnerCard.types";

const ACCOUNT: AdminQuizOwnerCardProps["owner"] = {
  kind: "account",
  account: { id: "a1", email: "ala@example.com", name: "Ala Nowak" },
};

const setup = (owner: AdminQuizOwnerCardProps["owner"], isLinked = true) =>
  renderWithI18n(
    <MemoryRouter>
      <AdminQuizOwnerCard owner={owner} isLinked={isLinked} />
    </MemoryRouter>,
  );

describe("<AdminQuizOwnerCard />", () => {
  describe("given an account the viewer may open", () => {
    it("is one link with the name and the e-mail", () => {
      setup(ACCOUNT);

      expect(
        screen.getByRole("link", { name: /Ala Nowak.*ala@example\.com/ }),
      ).toHaveAttribute("href", "/admin/accounts/a1");
    });
  });

  describe("given an account the viewer may only see", () => {
    it("shows the name and the e-mail and leads nowhere", () => {
      setup(ACCOUNT, false);

      expect(screen.getByText("Ala Nowak")).toBeVisible();
      expect(screen.getByText("ala@example.com")).toBeVisible();
      expect(screen.queryByRole("link")).toBeNull();
    });
  });

  describe("given an account that is still read", () => {
    it("already leads to it, busy", () => {
      setup({ kind: "loading", accountId: "a1" });

      const link = screen.getByRole("link", { name: "Konto" });

      expect(link).toHaveAttribute("href", "/admin/accounts/a1");
      expect(link).toHaveAttribute("aria-busy", "true");
    });
  });

  describe("given no account", () => {
    it("says so and leads nowhere", () => {
      setup({ kind: "none" });

      expect(screen.getByText("Bez konta")).toBeVisible();
      expect(screen.queryByRole("link")).toBeNull();
    });
  });
});
