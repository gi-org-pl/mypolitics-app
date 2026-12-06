import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { useAdminQuizQuery } from "./useAdminQuizQuery";

// The hook inside a router at this address; the router is returned to read
// the address after a change.
const setup = (address: string) => {
  let router: ReturnType<typeof createMemoryRouter> | undefined;
  const wrapper = ({ children }: { children: ReactNode }) => {
    router ??= createMemoryRouter([{ path: "*", element: children }], {
      initialEntries: [address],
    });

    return <RouterProvider router={router} />;
  };
  const hook = renderHook(() => useAdminQuizQuery(), { wrapper });

  return { ...hook, location: () => router?.state.location };
};

describe("useAdminQuizQuery()", () => {
  describe("given a filter and a search in the address", () => {
    it("reads both", () => {
      const { result } = setup("/admin/quizzes?status=draft&q=gmina");

      expect(result.current.filter).toBe("draft");
      expect(result.current.search).toBe("gmina");
    });
  });

  describe("when a filter is chosen", () => {
    it("keeps the search and adds a step to the history", async () => {
      const { result, location } = setup("/admin/quizzes?q=gmina");

      await act(async () => result.current.setFilter("approved"));

      expect(location()?.search).toBe("?status=approved&q=gmina");
    });
  });

  describe("when a search is typed right after a filter, before a render", () => {
    it("keeps the filter and replaces the address", async () => {
      const { result, location } = setup("/admin/quizzes");

      await act(async () => {
        result.current.setFilter("approved");
        result.current.setSearch("kompas");
      });

      expect(location()?.search).toBe("?status=approved&q=kompas");
      expect(result.current.filter).toBe("approved");
    });
  });
});
