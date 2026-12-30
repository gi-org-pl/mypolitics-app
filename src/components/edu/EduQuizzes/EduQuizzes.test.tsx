import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduQuizzes } from "./EduQuizzes";

const HISTORY = createCatalogueQuiz({ slug: "historia", name: "Historia" });
const EUROPE = createCatalogueQuiz({ slug: "europa", name: "Europa" });

const renderGroup = (quizzes: (typeof HISTORY)[], isLoading = false) =>
  renderWithI18n(
    <MemoryRouter>
      <EduQuizzes
        heading="Quizy edukacyjne"
        quizzes={quizzes}
        placeholderCount={3}
        isLoading={isLoading}
      />
    </MemoryRouter>,
  );

describe("<EduQuizzes />", () => {
  describe("given two quizzes", () => {
    it("is a section named by its heading", () => {
      renderGroup([HISTORY, EUROPE]);

      expect(
        screen.getByRole("region", { name: "Quizy edukacyjne" }),
      ).toBeInTheDocument();
    });

    it("links each card to its quiz's page, in order", () => {
      renderGroup([HISTORY, EUROPE]);

      const [grid] = screen.getAllByRole("list");
      const hrefs = within(grid)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href"));

      expect(hrefs.indexOf("/quizzes/historia")).toBeLessThan(
        hrefs.indexOf("/quizzes/europa"),
      );
    });
  });

  describe("while the quizzes are read", () => {
    it("keeps its heading over the places of its cards", () => {
      renderGroup([], true);

      expect(
        screen.getByRole("region", { name: "Quizy edukacyjne" }),
      ).toHaveAttribute("aria-busy", "true");
      // Each place draws a row for a phone and a tile from the tablet up.
      expect(screen.getAllByTestId("quiz-card-skeleton")).toHaveLength(6);
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given no quiz", () => {
    it("renders nothing", () => {
      const { container } = renderGroup([]);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
