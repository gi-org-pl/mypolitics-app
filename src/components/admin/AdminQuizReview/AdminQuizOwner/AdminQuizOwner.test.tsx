import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { AdminQuizOwnerState } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizOwner } from "./AdminQuizOwner";

const render = (owner: AdminQuizOwnerState) =>
  renderWithI18n(
    <MemoryRouter>
      <AdminQuizOwner owner={owner} />
    </MemoryRouter>,
  );

describe("<AdminQuizOwner />", () => {
  describe("given an account with a name", () => {
    it("links to it by name and shows its e-mail", () => {
      render({
        kind: "account",
        account: {
          id: "acc-1",
          email: "jan.kowalski@example.com",
          name: "Jan Kowalski",
        },
      });

      expect(
        screen.getByRole("link", { name: "Jan Kowalski" }),
      ).toHaveAttribute("href", "/admin/accounts/acc-1");
      expect(screen.getByText("jan.kowalski@example.com")).toBeVisible();
      expect(screen.getByText("Autor:")).toBeVisible();
    });
  });

  describe("given an account without a name", () => {
    it("links to it by e-mail", () => {
      render({
        kind: "account",
        account: { id: "acc-1", email: "jan.kowalski@example.com" },
      });

      expect(
        screen.getByRole("link", { name: "jan.kowalski@example.com" }),
      ).toBeVisible();
    });
  });

  describe.each([
    ["being read", { kind: "loading", accountId: "acc-1" }],
    ["that could not be read", { kind: "unknown", accountId: "acc-1" }],
  ] as const)("given an account %s", (_, owner) => {
    it("links to it as the author's account", () => {
      render(owner);

      expect(
        screen.getByRole("link", { name: "konto autora" }),
      ).toHaveAttribute("href", "/admin/accounts/acc-1");
    });
  });

  describe("given no owner", () => {
    it("says the quiz has no author", () => {
      render({ kind: "none" });

      expect(screen.getByText("Bez autora")).toBeVisible();
      expect(screen.queryByRole("link")).toBeNull();
    });
  });
});
