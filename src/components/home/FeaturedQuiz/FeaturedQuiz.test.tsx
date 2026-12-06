import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FeaturedQuiz } from "./FeaturedQuiz";

const renderFeatured = () =>
  renderWithI18n(
    <MemoryRouter>
      <FeaturedQuiz quiz={createCatalogueQuiz()} />
    </MemoryRouter>,
  );

describe("<FeaturedQuiz />", () => {
  describe("when it gets a quiz", () => {
    it("renders the quiz once, as a card that links to its page", () => {
      renderFeatured();

      expect(
        screen.getAllByRole("heading", { name: "Quiz Tożsamościowy" }),
      ).toHaveLength(1);
      expect(
        screen.getByRole("link", { name: "Quiz Tożsamościowy" }),
      ).toHaveAttribute("href", "/quizzes/mypolitics");
    });

    it("says what the quiz is under the card", () => {
      renderWithI18n(
        <MemoryRouter>
          <FeaturedQuiz
            quiz={createCatalogueQuiz({
              description: createMessage("Najbardziej zaawansowany test."),
            })}
          />
        </MemoryRouter>,
      );

      expect(
        screen.getByText("Najbardziej zaawansowany test."),
      ).toBeInTheDocument();
    });

    it("renders the banner with the preview of the quiz beside the card", () => {
      renderFeatured();

      expect(
        screen.getByRole("img", { name: "Podgląd wyników quizu myPolitics" }),
      ).toBeInTheDocument();
    });
  });
});
