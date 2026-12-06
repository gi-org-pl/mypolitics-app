import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { HomeQuizzesTileCard } from "./HomeQuizzesTileCard";

const renderCard = (
  pictures = [{ key: "a", quiz: createCatalogueQuiz(), offset: 0 }],
) =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter>
        <HomeQuizzesTileCard
          href="/quizzes?q=lata"
          countLabel="13 quizów"
          pictures={pictures}
        />
      </MemoryRouter>
    </I18nProvider>,
  );

describe("<HomeQuizzesTileCard />", () => {
  describe("given pictures", () => {
    it("is one link with the title, the count chip and the peeking pictures", () => {
      renderCard();

      const link = screen.getByRole("link", {
        name: "Wszystkie quizy 13 quizów",
      });

      expect(link).toHaveAttribute("href", "/quizzes?q=lata");
      expect(screen.getByRole("listitem")).toHaveTextContent("13 quizów");
      expect(screen.getByTestId("home-quizzes-tile-peek")).toBeInTheDocument();
    });
  });

  describe("given no picture", () => {
    it("leaves the bottom edge plain", () => {
      renderCard([]);

      expect(screen.queryByTestId("home-quizzes-tile-peek")).toBeNull();
    });
  });
});
