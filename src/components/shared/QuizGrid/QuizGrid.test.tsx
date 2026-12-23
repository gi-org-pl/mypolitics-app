import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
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
      expect(grid.querySelector("[data-prehydration]")).toBeNull();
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

      expect(
        screen.getByRole("link", { name: "Filozoficzny" }).closest(".group"),
      ).toHaveClass("rounded-[20px]");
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

  describe("given the prerender, which does not know the window's width", () => {
    it("holds a row for a phone and a tile for wider windows in each item, CSS showing one", () => {
      const html = renderToString(
        <I18nProvider i18n={i18n}>
          <MemoryRouter>
            <QuizGrid quizzes={QUIZZES} headingLevel={2} />
          </MemoryRouter>
        </I18nProvider>,
      );
      const page = new DOMParser().parseFromString(html, "text/html");
      const item = page.querySelector("li");

      expect(
        item?.querySelector('[class~="md:hidden"] [class~="rounded-[20px]"]'),
      ).not.toBeNull();
      expect(
        item?.querySelector('[class~="max-md:hidden"] [class~="rounded-3xl"]'),
      ).not.toBeNull();
      expect(page.querySelectorAll("h2")).toHaveLength(QUIZZES.length * 2);
      expect(page.querySelectorAll("[data-prehydration]")).toHaveLength(
        QUIZZES.length * 2,
      );
    });
  });

  describe("given the prerendered page the app takes over", () => {
    it.each([
      { window: "wide", isPhone: false, shown: '[class~="max-md:hidden"] a' },
      { window: "phone", isPhone: true, shown: '[class~="md:hidden"] a' },
    ])(
      "keeps the link of the card shown in a $window window, so a press begun before still opens the quiz",
      ({ isPhone, shown }) => {
        vi.stubGlobal("matchMedia", () => ({
          matches: isPhone,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }));

        const app = (
          <I18nProvider i18n={i18n}>
            <MemoryRouter>
              <QuizGrid quizzes={QUIZZES} />
            </MemoryRouter>
          </I18nProvider>
        );
        const container = document.createElement("div");

        document.body.append(container);
        container.innerHTML = renderToString(app);

        const pressed = container.querySelector(shown);

        render(app, { container, hydrate: true });

        expect(container.querySelector("[data-prehydration]")).toBeNull();
        expect(pressed).not.toBeNull();
        expect(screen.getByRole("link", { name: "Filozoficzny" })).toBe(
          pressed,
        );
      },
    );
  });

  describe("given a level for the headings", () => {
    it("gives it to every card", () => {
      renderGrid({ headingLevel: 2 });

      expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(2);
    });
  });
});
