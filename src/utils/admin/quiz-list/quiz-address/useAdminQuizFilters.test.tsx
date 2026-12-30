import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { useAdminQuizFilters } from "./useAdminQuizFilters";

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
  const hook = renderHook(() => useAdminQuizFilters(), { wrapper });

  return {
    ...hook,
    location: () => router?.state.location,
    historyAction: () => router?.state.historyAction,
  };
};

describe("useAdminQuizFilters()", () => {
  describe("when a filter is chosen", () => {
    it("keeps the others, goes to the first page and adds a step to the history", async () => {
      const { result, location, historyAction } = setup(
        "/admin/quizzes?q=gmina&page=3",
      );

      expect(result.current.filters).toMatchObject({ query: "gmina", page: 3 });

      await act(async () => result.current.changeFilters({ tab: "approved" }));

      expect(location()?.search).toBe("?status=approved&q=gmina");
      expect(historyAction()).toBe("PUSH");
    });
  });

  describe("when a search is typed right after a filter, before a render", () => {
    it("keeps the filter and replaces the address", async () => {
      const { result, location, historyAction } = setup("/admin/quizzes");

      await act(async () => {
        result.current.changeFilters({ tab: "approved" });
        result.current.changeFilters({ query: "kompas" });
      });

      expect(location()?.search).toBe("?status=approved&q=kompas");
      expect(historyAction()).toBe("REPLACE");
    });
  });

  describe("when a page is chosen", () => {
    it("keeps the filters and adds a step to the history", async () => {
      const { result, location, historyAction } = setup(
        "/admin/quizzes?status=all",
      );

      await act(async () => result.current.changeFilters({ page: 2 }));

      expect(location()?.search).toBe("?status=all&page=2");
      expect(historyAction()).toBe("PUSH");
    });
  });
});
