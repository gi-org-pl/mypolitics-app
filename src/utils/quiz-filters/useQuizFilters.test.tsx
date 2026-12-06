import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter, useLocation } from "react-router";
import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { useQuizFilters } from "./useQuizFilters";

const render = (address: string) =>
  renderHook(() => ({ ...useQuizFilters(), location: useLocation() }), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
    ),
  });

describe("useQuizFilters()", () => {
  describe("given an address with filters", () => {
    it("reads them", () => {
      const { result } = render("/?q=lata&wynik=party");

      expect(result.current.filters).toEqual({
        ...DEFAULT_QUIZ_FILTERS,
        query: "lata",
        resultKinds: ["party"],
      });
    });
  });

  describe("when a filter changes", () => {
    it("writes it to the address and keeps the other filters and parameters", () => {
      const { result } = render("/?q=lata&ref=mail");

      act(() => result.current.changeFilters({ lengths: ["long"] }));

      expect(result.current.location.search).toBe(
        "?ref=mail&q=lata&dlugosc=long",
      );
      expect(result.current.filters.lengths).toEqual(["long"]);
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
});
