import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { QuizGrid } from "./QuizGrid";
import type { QuizGridProps } from "./QuizGrid.types";

const QUIZZES = [
  createCatalogueQuiz({ slug: "filozoficzny", name: "Filozoficzny" }),
  createCatalogueQuiz({ slug: "kraje-starozytne", name: "Kraje starożytne" }),
];

const renderGrid = (props: Partial<QuizGridProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter>
        <QuizGrid quizzes={QUIZZES} {...props} />
      </MemoryRouter>
    </I18nProvider>,
  );

describe("<QuizGrid />", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("given quizzes on a wide screen", () => {
    it("lists a tile per quiz, each a link to its page", () => {
      renderGrid();

      const grid = screen.getAllByRole("list")[0];

      expect(grid.children).toHaveLength(2);
      expect(
        screen.getByRole("link", { name: "Filozoficzny" }),
      ).toHaveAttribute("href", "/quizzes/filozoficzny");
      expect(grid).toHaveClass("lg:grid-cols-3");
    });
  });

  describe("given a phone", () => {
    it("lists rows", () => {
      vi.stubGlobal("matchMedia", (query: string) => ({
        matches: query.includes("max-width"),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }));

      renderGrid();

      expect(screen.getByRole("link", { name: "Filozoficzny" })).toHaveClass(
        "rounded-[20px]",
      );
    });
  });

  describe("given one more item", () => {
    it("closes the list with it", () => {
      renderGrid({ children: <a href="/quizzes">Wszystkie quizy</a> });

      const items = Array.from(screen.getAllByRole("list")[0].children);

      expect(items).toHaveLength(3);
      expect(items.at(-1)).toHaveTextContent("Wszystkie quizy");
    });
  });
});
