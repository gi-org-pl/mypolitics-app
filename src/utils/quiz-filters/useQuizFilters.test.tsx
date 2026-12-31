import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter, useLocation } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";

import { useQuizFilters } from "./useQuizFilters";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));
vi.mock("@/utils/analytics/hasPosthogConsent", () => ({
  hasPosthogConsent: () => true,
}));

const render = (address: string) =>
  renderHook(() => ({ ...useQuizFilters(), location: useLocation() }), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
    ),
  });

describe("useQuizFilters()", () => {
  describe("given an address with filters", () => {
    it("reads them", () => {
      const { result } = render("/?q=lata&result=party");

      expect(result.current.filters).toEqual({
        ...DEFAULT_QUIZ_FILTERS,
        query: "lata",
        resultKinds: ["party"],
      });
    });
  });

  describe("when the same filter changes again", () => {
    it("tells analytics which one it is, once, and never its value", () => {
      const { result } = render("/");

      act(() => result.current.changeFilters({ query: "abo" }));
      act(() => result.current.changeFilters({ query: "aborcja" }));

      expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "quiz_list_filtered",
        { filter: "query" },
      );
    });
  });

  describe("when a filter changes", () => {
    it("writes it to the address and keeps the other filters and parameters", () => {
      const { result } = render("/?q=lata&ref=mail");

      act(() => result.current.changeFilters({ lengths: ["long"] }));

      expect(result.current.location.search).toBe(
        "?ref=mail&q=lata&length=long",
      );
      expect(result.current.filters.lengths).toEqual(["long"]);
    });
  });

  describe("when a second change comes before the first one is in the address", () => {
    it("keeps both", () => {
      const { result } = render("/");

      act(() => {
        const { changeFilters } = result.current;

        changeFilters({ query: "lata" });
        changeFilters({ tags: ["history"] });
      });

      expect(result.current.filters).toEqual({
        ...DEFAULT_QUIZ_FILTERS,
        query: "lata",
        tags: ["history"],
      });
    });
  });

  describe("when the address changes on its own after a change", () => {
    it("takes the filters of the address for the next change", () => {
      const { result } = render("/");

      act(() => result.current.changeFilters({ query: "lata" }));
      act(() => result.current.clearFilters());
      act(() => result.current.changeFilters({ sort: "newest" }));

      expect(result.current.filters).toEqual({
        ...DEFAULT_QUIZ_FILTERS,
        sort: "newest",
      });
    });
  });

  describe("when the filters are cleared", () => {
    it("takes every filter out of the address", () => {
      const { result } = render("/?q=lata&sort=newest&ref=mail");

      act(() => result.current.clearFilters());

      expect(result.current.location.search).toBe("?ref=mail");
      expect(result.current.filters).toEqual(DEFAULT_QUIZ_FILTERS);
    });
  });

  describe("given the page rendered to HTML with filters in the address", () => {
    it("renders the defaults, as the prerendered page has none", () => {
      const Probe = () => <p>{`query:${useQuizFilters().filters.query}.`}</p>;

      expect(
        renderToString(
          <MemoryRouter initialEntries={["/?q=lata"]}>
            <Probe />
          </MemoryRouter>,
        ),
      ).toContain("query:.");
    });
  });
});
