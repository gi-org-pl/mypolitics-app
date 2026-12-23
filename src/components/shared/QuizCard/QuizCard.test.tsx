import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import { storeSurveyRecord } from "@/utils/survey/session/hasStartedSurvey.fixtures";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizCard } from "./QuizCard";
import type { QuizCardProps } from "./QuizCard.types";

const renderCard = (
  layout?: QuizCardProps["layout"],
  quiz = createCatalogueQuiz(),
) =>
  renderWithI18n(
    <MemoryRouter>
      <QuizCard quiz={quiz} layout={layout} />
    </MemoryRouter>,
  );

describe("<QuizCard />", () => {
  describe("given no layout", () => {
    it("is the tile, with the orientation row", () => {
      renderCard();

      expect(screen.getByTestId("quiz-orientation-row")).toBeInTheDocument();
      expect(
        screen.queryByTestId("quiz-thumbnail-track"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given the row layout", () => {
    it("is the phone row, with the thumbnail", () => {
      renderCard("row");

      expect(screen.getByTestId("quiz-thumbnail-track")).toBeInTheDocument();
      expect(
        screen.queryByTestId("quiz-orientation-row"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a begun quiz whose slug the app does not know", () => {
    afterEach(() => localStorage.clear());

    it.each(["tile", "row", "featured"] as const)(
      "marks it to be continued by its project: %s",
      (layout) => {
        storeSurveyRecord("project-of-the-api", { answers: 2 });
        renderCard(
          layout,
          createCatalogueQuiz({
            slug: "woda",
            projectId: "project-of-the-api",
          }),
        );

        expect(screen.getByTitle("Kontynuuj quiz")).toBeInTheDocument();
      },
    );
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
