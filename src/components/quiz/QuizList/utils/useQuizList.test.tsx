import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { useQuizList } from "./useQuizList";

const QUIZZES = [
  createCatalogueQuiz({
    slug: "lata",
    name: "Polskie Lata 90.",
    takers: 10,
    minutes: 8,
    resultKinds: ["ideology"],
    tags: ["history"],
  }),
  createCatalogueQuiz({
    slug: "mypolitics",
    name: "Quiz Tożsamościowy",
    takers: 1000,
    minutes: 15,
    resultKinds: ["identity"],
  }),
  createCatalogueQuiz({
    slug: "prezydencki",
    name: "Quiz Prezydencki",
    takers: 500,
    minutes: 10,
    category: "electoral",
    resultKinds: ["candidate"],
    tags: ["elections"],
  }),
];

const render = (address = "/quizzes") =>
  renderHook(() => useQuizList(QUIZZES), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>
        <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
      </I18nProvider>
    ),
  });

const slugs = (quizzes: { slug: string }[]) => quizzes.map(({ slug }) => slug);

describe("useQuizList()", () => {
  describe("given nothing narrowed", () => {
    it("shows every quiz, the most popular first", () => {
      const { result } = render();

      expect(slugs(result.current.shown)).toEqual([
        "mypolitics",
        "prezydencki",
        "lata",
      ]);
    });

    it("counts the quizzes of each option", () => {
      const { result } = render();

      expect(result.current.counts.resultKinds).toMatchObject({
        identity: 1,
        ideology: 1,
        candidate: 1,
      });
      expect(result.current.counts.lengths).toMatchObject({
        short: 2,
        medium: 1,
      });
    });
  });

  describe("given filters in the address", () => {
    it("shows the quizzes that match them, in their order", () => {
      const { result } = render("/quizzes?dlugosc=short&sort=shortest");

      expect(slugs(result.current.shown)).toEqual(["lata", "prezydencki"]);
    });
  });

  describe("given tags in the address", () => {
    it("shows the quizzes that have one of them", () => {
      const { result } = render("/quizzes?temat=history,elections");

      expect(slugs(result.current.shown)).toEqual(["prezydencki", "lata"]);
      expect(result.current.counts.tags).toEqual({
        elections: 1,
        politics: 1,
        history: 1,
      });
    });
  });

  describe("when the chosen options are cleared", () => {
    it("takes them back and keeps the search, the tab and the order", () => {
      const { result } = render(
        "/quizzes?q=quiz&kategoria=electoral&wynik=candidate&temat=elections&dlugosc=short&sort=newest",
      );

      act(() => result.current.clearOptions());

      expect(result.current.filters).toEqual({
        query: "quiz",
        category: "electoral",
        resultKinds: [],
        tags: [],
        lengths: [],
        sort: "newest",
      });
    });
  });

  describe("when everything is cleared", () => {
    it("shows every quiz again", () => {
      const { result } = render("/quizzes?q=kompas");

      expect(result.current.shown).toEqual([]);

      act(() => result.current.clearFilters());

      expect(result.current.shown).toHaveLength(3);
    });
  });

  describe("when a filter changes", () => {
    it("narrows the list", () => {
      const { result } = render();

      act(() => result.current.changeFilters({ resultKinds: ["identity"] }));

      expect(slugs(result.current.shown)).toEqual(["mypolitics"]);
    });
  });
});
