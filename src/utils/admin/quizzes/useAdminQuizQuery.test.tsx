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

  return {
    ...hook,
    location: () => router?.state.location,
    historyAction: () => router?.state.historyAction,
  };
};

describe("useAdminQuizQuery()", () => {
  describe("given a filter, a search and a page in the address", () => {
    it("reads them", () => {
      const { result } = setup("/admin/quizzes?status=draft&q=gmina&page=2");

      expect(result.current.filters).toEqual({
        filter: "draft",
        search: "gmina",
        page: 2,
      });
    });
  });

  describe("when a filter is chosen", () => {
    it("keeps the search, goes to the first page and adds a step to the history", async () => {
      const { result, location, historyAction } = setup(
        "/admin/quizzes?q=gmina&page=3",
      );

      await act(async () => result.current.setFilter("approved"));

      expect(location()?.search).toBe("?status=approved&q=gmina");
      expect(historyAction()).toBe("PUSH");
    });
  });

  describe("when a topic is chosen and taken back", () => {
    it("keeps the filter and the search, goes to the first page and adds steps to the history", async () => {
      const { result, location, historyAction } = setup(
        "/admin/quizzes?status=all&q=gmina&page=3",
      );

      await act(async () => result.current.setTag("history"));

      expect(location()?.search).toBe("?status=all&temat=history&q=gmina");
      expect(historyAction()).toBe("PUSH");

      await act(async () => result.current.setTag(undefined));

      expect(location()?.search).toBe("?status=all&q=gmina");
    });
  });

  describe("when a search is typed", () => {
    it("goes to the first page and replaces the address", async () => {
      const { result, location, historyAction } = setup(
        "/admin/quizzes?page=2",
      );

      await act(async () => result.current.setSearch("kompas"));

      expect(location()?.search).toBe("?q=kompas");
      expect(historyAction()).toBe("REPLACE");
    });
  });

  describe("when a search is typed right after a filter, before a render", () => {
    it("keeps the filter", async () => {
      const { result, location } = setup("/admin/quizzes");

      await act(async () => {
        result.current.setFilter("approved");
        result.current.setSearch("kompas");
      });

      expect(location()?.search).toBe("?status=approved&q=kompas");
      expect(result.current.filters.filter).toBe("approved");
    });
  });

  describe("when a page is chosen", () => {
    it("keeps the filter and adds a step to the history", async () => {
      const { result, location, historyAction } = setup(
        "/admin/quizzes?status=all",
      );

      await act(async () => result.current.setPage(2));

      expect(location()?.search).toBe("?status=all&page=2");
      expect(historyAction()).toBe("PUSH");
    });
  });

  describe("when the page is corrected", () => {
    it("replaces the address", async () => {
      const { result, location, historyAction } = setup(
        "/admin/quizzes?page=9",
      );

      await act(async () => result.current.replacePage(3));

      expect(location()?.search).toBe("?page=3");
      expect(historyAction()).toBe("REPLACE");
    });
  });
});
