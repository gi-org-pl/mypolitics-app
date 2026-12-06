import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizCard } from "./QuizCard";
import type { QuizCardProps } from "./QuizCard.types";

const renderCard = (layout?: QuizCardProps["layout"]) =>
  renderWithI18n(
    <MemoryRouter>
      <QuizCard quiz={createCatalogueQuiz()} layout={layout} />
    </MemoryRouter>,
  );

describe("<QuizCard />", () => {
  describe("given no layout", () => {
    it("is the tile, with the orientation row", () => {
      renderCard();

      expect(screen.getByTestId("quiz-orientation-row")).toBeInTheDocument();
      expect(
        screen.queryByTestId("quiz-card-thumbnail-track"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given the row layout", () => {
    it("is the phone row, with the thumbnail", () => {
      renderCard("row");

      expect(
        screen.getByTestId("quiz-card-thumbnail-track"),
      ).toBeInTheDocument();
      expect(
        screen.queryByTestId("quiz-orientation-row"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given the featured layout", () => {
    it("is the featured card, with its picture", () => {
      renderCard("featured");

      expect(
        screen.getByTestId("quiz-card-featured-track"),
      ).toBeInTheDocument();
      expect(
        screen.queryByTestId("quiz-orientation-row"),
      ).not.toBeInTheDocument();
    });
  });
});
