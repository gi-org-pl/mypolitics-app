import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizSimilarQuizzes } from "./QuizSimilarQuizzes";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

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

const renderKnown = (slug: string, isOnLightBand = false) => {
  vi.mocked(quizCatalogueStore.peek).mockReturnValue(getPreparedQuizEntries());

  return renderSection(slug, isOnLightBand);
};

// The cards: the items of the section's grid, each one link named by its
// heading: the quiz's name, or its logo for a quiz with one.
const getCards = () => Array.from(document.querySelectorAll("ul.grid > li"));
const getCardTitles = () =>
  getCards().map((card) => {
    const heading = within(card as HTMLElement).getByRole("heading");

    return heading.textContent || heading.querySelector("img")?.alt;
  });

describe("<QuizSimilarQuizzes />", () => {
  afterEach(() => {
    vi.mocked(quizCatalogueStore.peek).mockReset();
  });

  describe("given the identity quiz", () => {
    it("offers the three most popular other quizzes of its category", () => {
      renderKnown("mypolitics");

      expect(
        screen.getByRole("heading", { level: 2, name: "Podobne quizy" }),
      ).toBeInTheDocument();
      expect(getCardTitles()).toEqual([
        "Filozoficzny",
        "Polskie Lata 90.",
        "Kraje starożytne",
      ]);
    });
  });

  describe("given a quiz of the elections", () => {
    it("offers the others of them", () => {
      renderKnown("prezydencki2025");

      expect(getCardTitles()).toEqual([
        "Eurowyborczy 2024",
        "Warszawski Radar Wyborczy",
        "Wyborczy 2023",
      ]);
    });
  });

  describe("while the quizzes are read", () => {
    it("holds the places of three cards, then shows them", async () => {
      vi.mocked(quizCatalogueStore.read).mockResolvedValueOnce(
        getPreparedQuizEntries(),
      );
      const { container } = renderSection("mypolitics");

      expect(container.querySelector("section")).toHaveAttribute(
        "aria-busy",
        "true",
      );
      expect(container.querySelectorAll(".animate-pulse")).toHaveLength(3);
      await waitFor(() => expect(getCards()).toHaveLength(3));
      expect(container.querySelector(".animate-pulse")).toBeNull();
    });
  });

  describe("given the quizzes could not be read", () => {
    it("is not there: the page has its own quiz to show", async () => {
      vi.mocked(quizCatalogueStore.read).mockRejectedValueOnce(
        new Error("no API"),
      );
      const { container } = renderSection("mypolitics");

      await waitFor(() =>
        expect(container.querySelector("section")).toBeNull(),
      );
    });
  });

  describe("when a card's start is pressed", () => {
    it("opens the landing page of that quiz", () => {
      const { router } = renderKnown("mypolitics");

      fireEvent.click(within(getCards()[0] as HTMLElement).getByRole("link"));

      expect(router.state.location.pathname).toBe("/quizzes/filozoficzny");
    });
  });

  describe("given the band of the section", () => {
    it("draws the light band when told, and white otherwise", () => {
      const light = renderKnown("mypolitics", true);

      expect(
        light.container.querySelector("section > [data-style]"),
      ).not.toBeNull();
      light.unmount();

      const white = renderKnown("mypolitics", false);

      expect(white.container.querySelector("section")).toHaveClass("bg-white");
      expect(
        white.container.querySelector("section > [data-style]"),
      ).toBeNull();
    });
  });
});
