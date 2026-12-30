import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizOwnerState } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizOwner } from "./AdminQuizOwner";

const ACCOUNT: AdminQuizOwnerState = {
  kind: "account",
  account: { id: "a1", email: "ala@example.com", name: "Ala Nowak" },
};

const setup = (owner: AdminQuizOwnerState, onChange?: () => void) =>
  renderWithI18n(
    <MemoryRouter>
      <AdminQuizOwner owner={owner} onChange={onChange} />
    </MemoryRouter>,
  );

describe("<AdminQuizOwner />", () => {
  describe("given an admin", () => {
    it("leads to the account and offers a change", () => {
      const onChange = vi.fn();

      setup(ACCOUNT, onChange);

      expect(screen.getByRole("link", { name: /Ala Nowak/ })).toHaveAttribute(
        "href",
        "/admin/accounts/a1",
      );

      fireEvent.click(screen.getByRole("button", { name: "Zmień konto" }));

      expect(onChange).toHaveBeenCalledOnce();
    });

    it("says that there is no account and offers to assign one", () => {
      setup({ kind: "none" }, vi.fn());

      expect(screen.getByText("Bez konta")).toBeVisible();
      expect(
        screen.getByRole("button", { name: "Przypisz konto" }),
      ).toBeEnabled();
    });

    it("keeps the change alone when the API did not give the account", () => {
      setup({ kind: "unknown", accountId: "a1" }, vi.fn());

      expect(screen.queryByRole("link")).toBeNull();
      expect(screen.getByRole("button", { name: "Zmień konto" })).toBeEnabled();
    });
  });

  describe("given a reviewer who is not an admin", () => {
    it("shows the account the API gave, without a link or a change", () => {
      setup(ACCOUNT);

      expect(screen.getByRole("region", { name: "Konto" })).toHaveTextContent(
        /Ala Nowak.*ala@example\.com/,
      );
      expect(screen.queryByRole("link")).toBeNull();
      expect(screen.queryByRole("button")).toBeNull();
    });

    it.each<AdminQuizOwnerState>([
      { kind: "none" },
      { kind: "loading", accountId: "a1" },
      { kind: "unknown", accountId: "a1" },
    ])("is left out when there is no account to show ($kind)", (owner) => {
      const { container } = setup(owner);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
