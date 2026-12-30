import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduHero } from "./EduHero";

describe("<EduHero />", () => {
  describe("given quizzes and scenarios", () => {
    it("names the page in its one heading of the first level", () => {
      renderWithI18n(
        <EduHero quizzes={[createCatalogueQuiz()]} scenarioCount={4} />,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Quizy edukacyjne" }),
      ).toBeInTheDocument();
    });

    it("lists its facts", () => {
      renderWithI18n(
        <EduHero quizzes={[createCatalogueQuiz()]} scenarioCount={4} />,
      );

      expect(screen.getByText("1 quiz")).toBeInTheDocument();
      expect(screen.getByText("4 scenariusze lekcji")).toBeInTheDocument();
      expect(screen.getByText("Bezpłatnie")).toBeInTheDocument();
    });
  });

  describe("while the quizzes are read", () => {
    it("names the page and its own facts, with shapes for the count and the orientations", () => {
      renderWithI18n(<EduHero quizzes={[]} scenarioCount={4} isLoading />);

      expect(
        screen.getByRole("heading", { level: 1, name: "Quizy edukacyjne" }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual(["4 scenariusze lekcji", "Bezpłatnie"]);
      expect(
        screen.getByTestId("skeleton-orientation-row"),
      ).toBeInTheDocument();
      expect(
        screen.queryByTestId("quiz-orientation-row"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given no quiz yet", () => {
    it("draws no row of orientations", () => {
      const { container } = renderWithI18n(
        <EduHero quizzes={[]} scenarioCount={4} />,
      );

      expect(container.querySelectorAll("img")).toHaveLength(0);
    });
  });
});
