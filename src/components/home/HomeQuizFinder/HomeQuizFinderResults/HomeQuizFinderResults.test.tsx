import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeQuizFinderResults } from "./HomeQuizFinderResults";

const QUIZZES = [
  createCatalogueQuiz({ slug: "polskie-lata-90", name: "Polskie Lata 90." }),
  createCatalogueQuiz({ slug: "filozoficzny", name: "Filozoficzny" }),
];

const renderResults = (isFocusedOnMount?: boolean) =>
  renderWithI18n(
    <MemoryRouter>
      <HomeQuizFinderResults
        quizzes={QUIZZES}
        isFocusedOnMount={isFocusedOnMount}
      />
    </MemoryRouter>,
  );

describe("<HomeQuizFinderResults />", () => {
  describe("given quizzes found", () => {
    it("lists them as the cards of the quiz lists, in their order", () => {
      renderResults();

      expect(
        screen
          .getAllByRole("heading", { level: 3 })
          .map((heading) => heading.textContent),
      ).toEqual(["Polskie Lata 90.", "Filozoficzny"]);
      expect(
        screen.getByRole("link", { name: "Polskie Lata 90." }),
      ).toHaveAttribute("href", "/quizzes/polskie-lata-90");
      expect(document.body).toHaveFocus();
    });
  });

  describe("given the list follows the last answer", () => {
    it("puts the focus on the first card's link", () => {
      renderResults(true);

      expect(
        screen.getByRole("link", { name: "Polskie Lata 90." }),
      ).toHaveFocus();
    });
  });
});
