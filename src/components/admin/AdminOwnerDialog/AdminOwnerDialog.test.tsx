import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccountsOutcome } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { AdminOwnerDialog } from "./AdminOwnerDialog";
import type { AdminOwnerDialogProps } from "./AdminOwnerDialog.types";

// A fictional account.
const LISTED: AdminAccountsOutcome = {
  kind: "listed",
  page: {
    accounts: [
      {
        id: "acc-1",
        email: "jan.kowalski@example.com",
        name: "Jan Kowalski",
        roles: ["CREATOR"],
        status: "ACTIVE",
        emailVerified: true,
        mfaEnabled: false,
        createdAt: "2026-10-12",
      },
    ],
    page: 1,
    pageSize: 8,
    totalCount: 1,
    totalPages: 1,
  },
};

const setup = (props: Partial<AdminOwnerDialogProps> = {}) => {
  const handlers = { onConfirm: vi.fn(), onCancel: vi.fn() };
  const searchAccounts = vi.fn(() => Promise.resolve(LISTED));

  renderWithI18n(
    <AdminOwnerDialog
      isSending={false}
      searchAccounts={searchAccounts}
      {...handlers}
      {...props}
    />,
  );

  return { ...handlers, searchAccounts };
};

const assign = () =>
  screen.getByRole("button", { name: "Ustaw" }) as HTMLButtonElement;

describe("<AdminOwnerDialog />", () => {
  describe("when an account is found, chosen and a reason given", () => {
    it("assigns the quiz to it with the reason", async () => {
      const { onConfirm, searchAccounts } = setup();

      expect(assign().disabled).toBe(true);

      fireEvent.change(
        screen.getByRole("searchbox", {
          name: "Szukaj po e-mailu lub imieniu",
        }),
        { target: { value: "kowal" } },
      );
      fireEvent.click(
        await screen.findByRole(
          "button",
          { name: /Jan Kowalski/ },
          { timeout: 2000 },
        ),
      );

      expect(assign().disabled).toBe(true);

      fireEvent.change(screen.getByRole("textbox", { name: "Powód" }), {
        target: { value: "Prośba autora." },
      });
      fireEvent.click(assign());

      expect(searchAccounts).toHaveBeenCalledWith(
        "kowal",
        expect.any(AbortSignal),
      );
      expect(onConfirm).toHaveBeenCalledWith("acc-1", "Prośba autora.");
    });
  });

  describe("given a quiz without an author", () => {
    it("offers no choice of no author", () => {
      setup();

      expect(screen.queryByRole("button", { name: "Bez konta" })).toBeNull();
    });
  });

  describe("given a quiz with an author", () => {
    it("can leave it without one, with the reason", () => {
      const { onConfirm } = setup({ hasOwner: true });
      const none = screen.getByRole("button", { name: "Bez konta" });

      fireEvent.click(none);
      expect(none).toHaveAttribute("aria-pressed", "true");
      expect(assign().disabled).toBe(true);

      fireEvent.change(screen.getByRole("textbox", { name: "Powód" }), {
        target: { value: "Zwrot do redakcji." },
      });
      fireEvent.click(assign());

      expect(onConfirm).toHaveBeenCalledWith(null, "Zwrot do redakcji.");
    });

    it("drops no author when an account is chosen", async () => {
      const { onConfirm } = setup({ hasOwner: true });

      fireEvent.click(screen.getByRole("button", { name: "Bez konta" }));
      fireEvent.change(
        screen.getByRole("searchbox", {
          name: "Szukaj po e-mailu lub imieniu",
        }),
        { target: { value: "kowal" } },
      );
      fireEvent.click(
        await screen.findByRole(
          "button",
          { name: /Jan Kowalski/ },
          { timeout: 2000 },
        ),
      );
      fireEvent.change(screen.getByRole("textbox", { name: "Powód" }), {
        target: { value: "Zwrot autorowi." },
      });
      fireEvent.click(assign());

      expect(screen.getByRole("button", { name: "Bez konta" })).toHaveAttribute(
        "aria-pressed",
        "false",
      );
      expect(onConfirm).toHaveBeenCalledWith("acc-1", "Zwrot autorowi.");
    });
  });

  describe("given a failure of the last try", () => {
    it("says why", () => {
      setup({ failure: { kind: "invalid", fields: [] } });

      expect(screen.getByRole("alert").textContent).toBe(
        "Sprawdź pola i spróbuj ponownie.",
      );
    });
  });

  describe("when Anuluj is pressed", () => {
    it("cancels", async () => {
      const { onCancel } = setup();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      await waitFor(() => expect(onCancel).toHaveBeenCalledTimes(1));
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <AdminOwnerDialog
          isSending={false}
          searchAccounts={() => Promise.resolve(LISTED)}
          onConfirm={vi.fn()}
          onCancel={close}
        />
      ));
      const control = screen.getByRole("textbox", { name: "Powód" });

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});
