import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { useAdminAccountQuery } from "./useAdminAccountQuery";

// The hook inside a router at this address; the router is returned to read
// the address and the history after a change.
const setup = (address: string) => {
  let router: ReturnType<typeof createMemoryRouter> | undefined;
  const wrapper = ({ children }: { children: ReactNode }) => {
    router ??= createMemoryRouter([{ path: "*", element: children }], {
      initialEntries: [address],
    });

    return <RouterProvider router={router} />;
  };
  const hook = renderHook(() => useAdminAccountQuery(), { wrapper });

  return {
    ...hook,
    location: () => router?.state.location,
    action: () => router?.state.historyAction,
  };
};

describe("useAdminAccountQuery()", () => {
  describe("given filters in the address", () => {
    it("reads them", () => {
      const { result } = setup("/admin/accounts?q=ala&role=admin&page=2");

      expect(result.current.filters).toEqual({
        search: "ala",
        status: undefined,
        role: "ADMIN",
        page: 2,
      });
    });
  });

  describe("when a search is typed", () => {
    it("starts from the first page and replaces the address", async () => {
      const { result, location, action } = setup(
        "/admin/accounts?status=active&page=3",
      );

      await act(async () => result.current.setSearch("nowak"));

      expect(location()?.search).toBe("?q=nowak&status=active");
      expect(action()).toBe("REPLACE");
    });
  });

  describe("when a status or a role is chosen", () => {
    it("starts from the first page and adds a step to the history", async () => {
      const { result, location, action } = setup("/admin/accounts?page=2");

      await act(async () => result.current.setStatus("SUSPENDED"));

      expect(location()?.search).toBe("?status=suspended");
      expect(action()).toBe("PUSH");

      await act(async () => result.current.setRole("REVIEWER"));

      expect(location()?.search).toBe("?status=suspended&role=reviewer");
    });
  });

  describe("when every status is chosen again", () => {
    it("drops the filter", async () => {
      const { result, location } = setup("/admin/accounts?status=active");

      await act(async () => result.current.setStatus(undefined));

      expect(location()?.search).toBe("");
    });
  });

  describe("when a page is chosen", () => {
    it("keeps the filters", async () => {
      const { result, location, action } = setup("/admin/accounts?q=ala");

      await act(async () => result.current.setPage(2));

      expect(location()?.search).toBe("?q=ala&page=2");
      expect(action()).toBe("PUSH");
    });
  });

  describe("when the page is corrected", () => {
    it("keeps the filters and replaces the address", async () => {
      const { result, location, action } = setup(
        "/admin/accounts?q=ala&page=99",
      );

      await act(async () => result.current.replacePage(3));

      expect(location()?.search).toBe("?q=ala&page=3");
      expect(action()).toBe("REPLACE");
    });
  });

  describe("when a search is typed right after a role, before a render", () => {
    it("keeps the role", async () => {
      const { result, location } = setup("/admin/accounts");

      await act(async () => {
        result.current.setRole("ADMIN");
        result.current.setSearch("ala");
      });

      expect(location()?.search).toBe("?q=ala&role=admin");
    });
  });
});
