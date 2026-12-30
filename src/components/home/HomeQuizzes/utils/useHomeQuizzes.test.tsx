import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { useHomeQuizzes } from "./useHomeQuizzes";

const HERO = createCatalogueQuiz({
  slug: "hero",
  name: "Polskie Lata 90.",
  takers: 1000,
});
const REST = ["a", "b", "c", "d", "e", "f"].map((slug, index) =>
  createCatalogueQuiz({ slug, name: `Quiz ${slug}`, takers: 100 - index }),
);
const CATALOGUE = [HERO, ...REST];

const render = (address = "/", rest = REST, catalogue = CATALOGUE) =>
  renderHook(() => useHomeQuizzes(rest, catalogue), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>
        <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
      </I18nProvider>
    ),
  });

const slugs = (quizzes: { slug: string }[]) => quizzes.map(({ slug }) => slug);

describe("useHomeQuizzes()", () => {
  describe("given nothing narrowed", () => {
    it("shows the five most popular quizzes of the rest, and counts every quiz", () => {
      const { result } = render();

      expect(slugs(result.current.shown)).toEqual(["a", "b", "c", "d", "e"]);
      expect(result.current.listing.matching).toHaveLength(7);
      expect(slugs(result.current.pictures)).toEqual(["hero", "f"]);
      expect(result.current.href).toBe("/quizzes");
    });
  });

  describe("given that the page shows every quiz above the grid", () => {
    it("shows them again, as nothing was searched for", () => {
      const { result } = render("/", [], [HERO]);

      expect(slugs(result.current.shown)).toEqual(["hero"]);
      expect(result.current.listing.matching).toHaveLength(1);
    });
  });

  describe("given a search", () => {
    it("looks through every quiz and carries the search to the list", () => {
      const { result } = render("/?q=lata");

      expect(slugs(result.current.shown)).toEqual(["hero"]);
      expect(result.current.listing.matching).toHaveLength(1);
      // Every match is shown: the tile shows the matches themselves.
      expect(slugs(result.current.pictures)).toEqual(["hero"]);
      expect(result.current.href).toBe("/quizzes?q=lata");
    });
  });

  describe("given a search nothing matches", () => {
    it("shows nothing", () => {
      const { result } = render("/?q=kompas");

      expect(result.current.shown).toEqual([]);
      expect(result.current.listing.matching).toHaveLength(0);
    });
  });

  describe("when a filter changes", () => {
    it("narrows the grid and counts the options over every quiz", () => {
      const { result } = render();

      act(() => result.current.listing.changeFilters({ query: "quiz a" }));

      expect(slugs(result.current.shown)).toEqual(["a"]);
      expect(result.current.listing.counts.resultKinds.identity).toBe(1);
      expect(result.current.listing.filters.query).toBe("quiz a");
    });
  });

  describe("when the filters are cleared", () => {
    it("shows the rest again", () => {
      const { result } = render("/?q=lata");

      act(() => result.current.listing.clearFilters());

      expect(slugs(result.current.shown)).toEqual(["a", "b", "c", "d", "e"]);
    });
  });
});
