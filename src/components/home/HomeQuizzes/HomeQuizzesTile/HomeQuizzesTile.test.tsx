import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { HomeQuizzesTile } from "./HomeQuizzesTile";

const renderTile = (count: number) =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter>
        <HomeQuizzesTile
          href="/quizzes?q=lata"
          count={count}
          quizzes={[createCatalogueQuiz()]}
        />
      </MemoryRouter>
    </I18nProvider>,
  );

describe("<HomeQuizzesTile />", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("given a wide screen", () => {
    it("is the tile with the count and nine peeking pictures", () => {
      renderTile(13);

      expect(
        screen.getByRole("link", { name: "Wszystkie quizy 13 quizów" }),
      ).toHaveAttribute("href", "/quizzes?q=lata");
      expect(
        screen.getByTestId("home-quizzes-tile-peek").firstElementChild
          ?.children,
      ).toHaveLength(9);
    });
  });

  describe("given one quiz", () => {
    it("counts it in the singular", () => {
      renderTile(1);

      expect(
        screen.getByRole("link", { name: "Wszystkie quizy 1 quiz" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a phone", () => {
    it("is the row with the stack", () => {
      vi.stubGlobal("matchMedia", (query: string) => ({
        matches: query.includes("max-width"),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }));

      renderTile(2);

      expect(
        screen.getByRole("link", { name: "Wszystkie quizy 2 quizy" }),
      ).toBeInTheDocument();
      expect(screen.getByTestId("home-quizzes-tile-stack")).toBeInTheDocument();
    });
  });
});
