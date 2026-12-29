import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeFeatured } from "./HomeFeatured";
import type { HomeFeaturedProps } from "./HomeFeatured.types";

const PRESIDENTIAL = createCatalogueQuiz({
  slug: "prezydencki2025",
  name: "Quiz Prezydencki 2025",
});
const NINETIES = createCatalogueQuiz({
  slug: "polskie-lata-90",
  name: "Polskie Lata 90.",
});

const renderSection = (quizzes: HomeFeaturedProps["quizzes"]) =>
  renderWithI18n(
    <MemoryRouter>
      <HomeFeatured quizzes={quizzes} />
    </MemoryRouter>,
  );

describe("<HomeFeatured />", () => {
  describe("given two quizzes", () => {
    it("is a section named by its heading", () => {
      renderSection([PRESIDENTIAL, NINETIES]);

      expect(
        screen.getByRole("region", { name: "Wyróżnione" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 2, name: "Wyróżnione" }),
      ).toBeInTheDocument();
    });

    it("lists them in order as featured cards, side by side from the laptop up", () => {
      renderSection([PRESIDENTIAL, NINETIES]);

      // The first list is the section's; each card lists its facts.
      const [list] = screen.getAllByRole("list");

      expect(list).toHaveClass("lg:grid-cols-2");
      expect(
        within(list)
          .getAllByRole("link")
          .map((link) => link.getAttribute("href")),
      ).toEqual(["/quizzes/prezydencki2025", "/quizzes/polskie-lata-90"]);
      expect(screen.getAllByTestId("quiz-card-featured-track")).toHaveLength(2);
    });
  });

  describe("while the quizzes are read", () => {
    it("keeps its heading over two shapes of cards", () => {
      const { container } = renderWithI18n(
        <MemoryRouter>
          <HomeFeatured quizzes={[]} isLoading />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("region", { name: "Wyróżnione" }),
      ).toHaveAttribute("aria-busy", "true");
      expect(container.querySelectorAll(".animate-pulse")).toHaveLength(2);
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given no quizzes", () => {
    it("renders nothing", () => {
      const { container } = renderSection([]);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
