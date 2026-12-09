import { fireEvent, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useAdminAccounts } from "@/utils/admin/accounts/useAdminAccounts";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import AdminAccountsRoute, { meta } from "./admin.accounts._index";

vi.mock("@/utils/admin/accounts/useAdminAccounts");

const renderAt = (address: string) => {
  const router = createMemoryRouter(
    [{ path: "/admin/accounts", element: <AdminAccountsRoute /> }],
    { initialEntries: [address] },
  );
  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

describe("the /admin/accounts page", () => {
  beforeEach(() => {
    vi.mocked(useAdminAccounts).mockReturnValue({
      outcome: {
        kind: "listed",
        page: {
          accounts: [
            {
              id: "a1",
              email: "ala.nowak@example.com",
              name: "Ala Nowak",
              roles: ["CREATOR", "ADMIN"],
              status: "ACTIVE",
              emailVerified: true,
              mfaEnabled: true,
              createdAt: "2026-03-04",
            },
          ],
          page: 1,
          pageSize: 20,
          totalCount: 41,
          totalPages: 3,
        },
      },
      isUpdating: false,
      retry: vi.fn(),
    });
  });

  describe("given filters in the address", () => {
    it("reads the accounts by them", () => {
      renderAt("/admin/accounts?q=ala&status=suspended&role=admin&page=2");

      expect(useAdminAccounts).toHaveBeenLastCalledWith({
        search: "ala",
        status: "SUSPENDED",
        role: "ADMIN",
        page: 2,
      });
      expect(
        screen.getByRole("searchbox", {
          name: "Szukaj konta po e-mailu lub imieniu",
        }),
      ).toHaveValue("ala");
      expect(
        screen.getByRole("button", { name: "Status: Zawieszone" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Rola: Administrator" }),
      ).toBeInTheDocument();
    });
  });

  describe("when a search is typed", () => {
    it("replaces the address with it, from the first page", () => {
      const router = renderAt("/admin/accounts?page=3");

      fireEvent.change(
        screen.getByRole("searchbox", {
          name: "Szukaj konta po e-mailu lub imieniu",
        }),
        { target: { value: "nowak" } },
      );

      expect(router.state.location.search).toBe("?q=nowak");
      expect(router.state.historyAction).toBe("REPLACE");
    });
  });

  describe("when a role is chosen", () => {
    it("puts it in the address", () => {
      const router = renderAt("/admin/accounts?q=ala");

      fireEvent.keyDown(
        screen.getByRole("button", { name: "Rola: Każda rola" }),
        { key: "Enter" },
      );
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Recenzent" }));

      expect(router.state.location.search).toBe("?q=ala&role=reviewer");
    });
  });

  describe("when another page is chosen", () => {
    it("puts it in the address", () => {
      const router = renderAt("/admin/accounts");

      fireEvent.click(screen.getByRole("button", { name: "2" }));

      expect(router.state.location.search).toBe("?page=2");
      expect(router.state.historyAction).toBe("PUSH");
    });
  });

  describe("given a page past the last one in the address", () => {
    it("moves to the last page in place", () => {
      vi.mocked(useAdminAccounts).mockReturnValue({
        outcome: {
          kind: "listed",
          page: {
            accounts: [],
            page: 99,
            pageSize: 20,
            totalCount: 41,
            totalPages: 3,
          },
        },
        isUpdating: false,
        retry: vi.fn(),
      });

      const router = renderAt("/admin/accounts?status=active&page=99");

      expect(router.state.location.search).toBe("?status=active&page=3");
      expect(router.state.historyAction).toBe("REPLACE");
    });
  });

  it("is not indexed", () => {
    expect(
      meta({ matches: [] } as unknown as Parameters<typeof meta>[0]),
    ).toContainEqual({ name: "robots", content: "noindex" });
  });
});
