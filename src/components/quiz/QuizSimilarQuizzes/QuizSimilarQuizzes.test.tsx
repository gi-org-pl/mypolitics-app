import { fireEvent, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizSimilarQuizzes } from "./QuizSimilarQuizzes";

vi.mock("@/utils/survey/hasQuizLanding", () => ({
  hasQuizLanding: (slug: string) =>
    [
      "mypolitics",
      "filozoficzny",
      "preferencje-muzyczne",
      "kraje-starozytne",
      "wyborczy-2023",
    ].includes(slug),
}));

const renderSection = (slug: string, isOnLightBand = false) => {
  const router = createMemoryRouter(
    [
      {
        path: "/quizzes/:quizSlug",
        element: (
          <QuizSimilarQuizzes
            slug={slug}
            isOnLightBand={isOnLightBand}
            colors={[]}
          />
        ),
      },
    ],
    { initialEntries: [`/quizzes/${slug}`] },
  );

  const view = renderWithI18n(<RouterProvider router={router} />);

  return { router, ...view };
};

// The cards: the items of the section's grid, each named by its heading.
const getCards = () => Array.from(document.querySelectorAll("ul.grid > li"));
// A card is named by its heading: its title, or its logo for a quiz with one.
const getCardTitles = () =>
  getCards().map((card) => {
    const [heading] = within(card as HTMLElement).getAllByRole("heading");

    return heading.textContent || heading.querySelector("img")?.alt;
  });

describe("<QuizSimilarQuizzes />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given the identity quiz", () => {
    it("offers three other quizzes the app may link to, none of them the identity quiz", () => {
      renderSection("mypolitics");

      expect(
        screen.getByRole("heading", { level: 2, name: "Podobne quizy" }),
      ).toBeInTheDocument();
      expect(getCardTitles()).toEqual([
        "Wyborczy 2023",
        "Preferencje muzyczne",
        "Filozoficzny",
      ]);
    });
  });

  describe("given a social quiz", () => {
    it("offers its category first", () => {
      renderSection("filozoficzny");

      expect(getCardTitles()).toEqual([
        "Preferencje muzyczne",
        "Kraje starożytne",
        "myPolitics",
      ]);
    });
  });

  describe("when a card's start is pressed", () => {
    it("opens the landing page of that quiz", () => {
      const { router } = renderSection("mypolitics");

      fireEvent.click(
        within(getCards()[0] as HTMLElement)
          .getAllByRole("button")
          .at(-1) as HTMLElement,
      );

      expect(router.state.location.pathname).toBe("/quizzes/wyborczy-2023");
    });
  });

  describe("given the band of the section", () => {
    it("draws the light band when told, and white otherwise", () => {
      const light = renderSection("mypolitics", true);

      expect(light.container.querySelector("[data-style]")).not.toBeNull();
      light.unmount();

      const white = renderSection("mypolitics", false);

      expect(white.container.querySelector("section")).toHaveClass("bg-white");
      expect(white.container.querySelector("[data-style]")).toBeNull();
    });
  });
});
