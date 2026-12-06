import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { HomeQuizzesTileRow } from "./HomeQuizzesTileRow";

const renderRow = (length: number) =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter>
        <HomeQuizzesTileRow
          href="/quizzes"
          countLabel="13 quizów"
          pictures={Array.from({ length }, (_, index) => ({
            key: `a-${index}`,
            quiz: createCatalogueQuiz(),
            offset: index,
          }))}
        />
      </MemoryRouter>
    </I18nProvider>,
  );

describe("<HomeQuizzesTileRow />", () => {
  describe("given more pictures than the stack holds", () => {
    it("is one link with a stack of three, the title and the count", () => {
      renderRow(9);

      expect(
        screen.getByRole("link", { name: "Wszystkie quizy 13 quizów" }),
      ).toHaveAttribute("href", "/quizzes");
      expect(
        screen.getByTestId("home-quizzes-tile-stack").children,
      ).toHaveLength(3);
    });
  });

  describe("given no picture", () => {
    it("has no stack", () => {
      renderRow(0);

      expect(screen.queryByTestId("home-quizzes-tile-stack")).toBeNull();
    });
  });
});
