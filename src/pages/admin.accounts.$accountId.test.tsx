import { fireEvent, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ACCOUNT as SIGNED_IN } from "@/services/auth/utils/account/readAccount.fixtures";
import type {
  AdminAccount,
  AdminAccountDialog,
  AdminOutletContext,
} from "@/types/admin";
import { useAdminAccount } from "@/utils/admin/accounts/useAdminAccount";
import { useAdminAccountActions } from "@/utils/admin/accounts/useAdminAccountActions";
import { useAdminAccountHistory } from "@/utils/admin/accounts/useAdminAccountHistory";
import { useAdminAccountSessions } from "@/utils/admin/accounts/useAdminAccountSessions";
import { useAdminAccountSignIns } from "@/utils/admin/accounts/useAdminAccountSignIns";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import AdminAccountRoute, { meta } from "./admin.accounts.$accountId";

vi.mock("@/utils/admin/accounts/useAdminAccount");
vi.mock("@/utils/admin/accounts/useAdminAccountHistory");
vi.mock("@/utils/admin/accounts/useAdminAccountActions");
vi.mock("@/utils/admin/accounts/useAdminAccountSignIns");
vi.mock("@/utils/admin/accounts/useAdminAccountSessions");

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "a1",
  email: "jan.kowalski@example.com",
  name: "Jan Kowalski",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: true,
  createdAt: "2026-10-12",
};

const account = {
  state: { kind: "ready" as const, account: ACCOUNT },
  reload: vi.fn(),
  apply: vi.fn(),
  refresh: vi.fn(),
};

const history = {
  state: {
    kind: "ready" as const,
    history: { entries: [], page: 1, totalPages: 1, names: {}, titles: {} },
  },
  suspension: undefined,
  setPage: vi.fn(),
  retry: vi.fn(),
  reload: vi.fn(),
};

const activity = () => ({
  state: {
    kind: "ready" as const,
    page: { items: [], page: 1, totalPages: 0 },
  },
  setPage: vi.fn(),
  retry: vi.fn(),
  reload: vi.fn(),
});

const signIns = activity();
const sessions = activity();

const actions = (dialog?: AdminAccountDialog) => ({
  dialog,
  isSending: false,
  failure: undefined,
  notice: undefined,
  open: vi.fn(),
  close: vi.fn(),
  confirm: vi.fn(),
});

// The route under a layout that hands over the admin signed in, as /admin
// does.
const renderAt = (address: string, context?: AdminOutletContext) =>
  renderWithI18n(
    <RouterProvider
      router={createMemoryRouter(
        [
          {
            path: "/admin",
            element: <Outlet context={context} />,
            children: [
              { path: "accounts/:accountId", element: <AdminAccountRoute /> },
            ],
          },
        ],
        { initialEntries: [address] },
      )}
    />,
  );

describe("the /admin/accounts/:accountId page", () => {
  beforeEach(() => {
    vi.mocked(useAdminAccount).mockReturnValue(account);
    vi.mocked(useAdminAccountHistory).mockReturnValue(history);
    vi.mocked(useAdminAccountSignIns).mockReturnValue(signIns);
    vi.mocked(useAdminAccountSessions).mockReturnValue(sessions);
  });

  describe("given another account", () => {
    it("reads it and its history, and wires the steps to it", () => {
      const current = actions();

      vi.mocked(useAdminAccountActions).mockReturnValue(current);
      renderAt("/admin/accounts/a1", {
        onRefusal: vi.fn(),
        account: SIGNED_IN,
      });

      expect(useAdminAccount).toHaveBeenCalledWith("a1");
      expect(useAdminAccountHistory).toHaveBeenCalledWith("a1");
      expect(useAdminAccountSignIns).toHaveBeenCalledWith("a1");
      expect(useAdminAccountSessions).toHaveBeenCalledWith("a1");
      expect(
        screen.getByRole("region", { name: "Ostatnie logowania" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("region", { name: "Aktywne sesje" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("heading", { name: "Jan Kowalski" }),
      ).toBeTruthy();

      fireEvent.click(screen.getByRole("button", { name: "Zawieś" }));

      expect(current.open).toHaveBeenCalledWith("suspend");
    });
  });

  describe("when a step is done", () => {
    it("puts the account in place or reads it again, and starts the history over", () => {
      vi.mocked(useAdminAccountActions).mockReturnValue(actions());
      renderAt("/admin/accounts/a1");

      const { onChanged, onReset, onStale } = vi.mocked(useAdminAccountActions)
        .mock.lastCall?.[0] ?? {
        onChanged: () => undefined,
        onReset: () => undefined,
        onStale: () => undefined,
      };

      onChanged({ ...ACCOUNT, status: "SUSPENDED" });
      onReset();
      onStale();

      expect(account.apply).toHaveBeenCalledWith({
        ...ACCOUNT,
        status: "SUSPENDED",
      });
      expect(account.refresh).toHaveBeenCalledTimes(2);
      expect(history.reload).toHaveBeenCalledTimes(3);
      expect(sessions.reload).toHaveBeenCalledTimes(3);
    });
  });

  describe("given a suspended account", () => {
    const suspended = { ...ACCOUNT, status: "SUSPENDED" as const };

    it("shows the suspension the API tells of", () => {
      vi.mocked(useAdminAccountActions).mockReturnValue(actions());
      vi.mocked(useAdminAccount).mockReturnValue({
        ...account,
        state: {
          kind: "ready",
          account: {
            ...suspended,
            suspension: { reason: "Z API.", createdAt: "2026-12-02T10:00:00Z" },
          },
        },
      });
      vi.mocked(useAdminAccountHistory).mockReturnValue({
        ...history,
        suspension: {
          reason: "Z historii.",
          createdAt: "2026-12-01T10:00:00Z",
        },
      });
      renderAt("/admin/accounts/a1");

      expect(screen.getByText("Powód: Z API.")).toBeTruthy();
    });

    it("falls back on the one of the history while the API tells none", () => {
      vi.mocked(useAdminAccountActions).mockReturnValue(actions());
      vi.mocked(useAdminAccount).mockReturnValue({
        ...account,
        state: { kind: "ready", account: suspended },
      });
      vi.mocked(useAdminAccountHistory).mockReturnValue({
        ...history,
        suspension: {
          reason: "Z historii.",
          createdAt: "2026-12-01T10:00:00Z",
        },
      });
      renderAt("/admin/accounts/a1");

      expect(screen.getByText("Powód: Z historii.")).toBeTruthy();
    });
  });

  describe("given the admin's own account", () => {
    it("holds the steps", () => {
      vi.mocked(useAdminAccountActions).mockReturnValue(actions());
      renderAt(`/admin/accounts/a1`, {
        onRefusal: vi.fn(),
        account: { ...SIGNED_IN, id: "a1" },
      });

      expect(
        (screen.getByRole("button", { name: "Zawieś" }) as HTMLButtonElement)
          .disabled,
      ).toBe(true);
    });
  });

  describe("given the suspend dialog open", () => {
    it("sends the step with the reason", () => {
      const current = actions("suspend");

      vi.mocked(useAdminAccountActions).mockReturnValue(current);
      renderAt("/admin/accounts/a1");

      fireEvent.change(screen.getByRole("textbox", { name: "Powód" }), {
        target: { value: "Spam." },
      });
      fireEvent.keyDown(
        screen.getByRole("slider", { name: "Przesuń, aby zawiesić" }),
        { key: "End" },
      );

      expect(current.confirm).toHaveBeenCalledWith("suspend", "Spam.");
    });
  });

  describe("given the history is refused", () => {
    it("hands the refusal to the guard", () => {
      const onRefusal = vi.fn();

      vi.mocked(useAdminAccountActions).mockReturnValue(actions());
      vi.mocked(useAdminAccountHistory).mockReturnValue({
        ...history,
        state: { kind: "failed", refusal: "signed-out" },
      });
      renderAt("/admin/accounts/a1", { onRefusal, account: SIGNED_IN });

      expect(onRefusal).toHaveBeenCalledWith("signed-out");
    });
  });

  describe("given the sessions are refused", () => {
    it("hands the refusal to the guard", () => {
      const onRefusal = vi.fn();

      vi.mocked(useAdminAccountActions).mockReturnValue(actions());
      vi.mocked(useAdminAccountSessions).mockReturnValue({
        ...sessions,
        state: { kind: "failed", refusal: "forbidden" },
      });
      renderAt("/admin/accounts/a1", { onRefusal, account: SIGNED_IN });

      expect(onRefusal).toHaveBeenCalledWith("forbidden");
    });
  });

  describe("the meta", () => {
    it("is never indexed", () => {
      const tags = meta({
        matches: [],
        params: { accountId: "a1" },
      } as never);

      expect(tags).toContainEqual({ name: "robots", content: "noindex" });
    });
  });
});
