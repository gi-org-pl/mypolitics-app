import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { useQuizListing } from "./useQuizListing";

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
    tags: [],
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
  renderHook(() => useQuizListing(QUIZZES), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>
        <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
      </I18nProvider>
    ),
  });

const slugs = (quizzes: { slug: string }[]) => quizzes.map(({ slug }) => slug);

describe("useQuizListing()", () => {
  describe("given nothing narrowed", () => {
    it("matches every quiz, one without a topic too, in the recommended order", () => {
      const { result } = render();

      expect(slugs(result.current.matching)).toEqual([
        "mypolitics",
        "prezydencki",
        "lata",
      ]);
    });

    it("counts the quizzes of each option", () => {
      const { counts } = render().result.current;

      expect(counts.resultKinds).toMatchObject({
        identity: 1,
        ideology: 1,
        candidate: 1,
      });
      expect(counts.lengths).toMatchObject({ short: 2, medium: 1 });
      expect(counts.tags).toEqual({ history: 1, elections: 1 });
    });
  });

  describe("given filters in the address", () => {
    it("matches the quizzes they leave, in their order", () => {
      const { result } = render("/quizzes?length=short&sort=shortest");

      expect(slugs(result.current.matching)).toEqual(["lata", "prezydencki"]);
    });
  });

  describe("given the tab of an earlier version in the address", () => {
    it("matches the quizzes that tab listed", () => {
      const { result } = render("/quizzes?category=electoral");

      expect(slugs(result.current.matching)).toEqual(["prezydencki"]);
    });
  });

  describe("when a filter changes", () => {
    it("narrows the list", () => {
      const { result } = render();

      act(() => result.current.changeFilters({ resultKinds: ["identity"] }));

      expect(slugs(result.current.matching)).toEqual(["mypolitics"]);
    });
  });

  describe("when the filters are cleared", () => {
    it("matches every quiz again and moves the focus to the list", () => {
      const { result } = render("/quizzes?q=kompas&topic=history");
      const panel = document.createElement("div");

      panel.tabIndex = -1;
      document.body.append(panel);
      result.current.panelRef.current = panel;

      expect(result.current.matching).toEqual([]);

      act(() => result.current.clearFilters());

      expect(result.current.matching).toHaveLength(3);
      expect(panel).toHaveFocus();
      panel.remove();
    });
  });
});
