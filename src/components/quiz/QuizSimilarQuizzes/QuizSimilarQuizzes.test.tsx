import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import { rememberOwnResult } from "@/utils/comparison/own-results/rememberOwnResult";
import { getComparisonStorage } from "@/utils/comparison/people/getComparisonStorage";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizSimilarQuizzes } from "./QuizSimilarQuizzes";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const createSectionRouter = (slug: string) =>
  createMemoryRouter(
    [
      {
        path: "/quizzes/:quizSlug",
        element: <QuizSimilarQuizzes slug={slug} colors={[]} />,
      },
    ],
    { initialEntries: [`/quizzes/${slug}`] },
  );

const renderSection = (slug: string) => {
  const router = createSectionRouter(slug);

  const view = renderWithI18n(<RouterProvider router={router} />);

  return { router, ...view };
};

const renderKnown = (slug: string) => {
  vi.mocked(quizCatalogueStore.peek).mockReturnValue(getPreparedQuizEntries());

  return renderSection(slug);
};

const finishQuiz = (slug: string) => {
  const quiz = getPreparedQuizEntries().find((entry) => entry.slug === slug);

  rememberOwnResult(getComparisonStorage(), {
    surveyId: quiz?.surveyId ?? "",
    resultId: "0b9f3c1e-5a7d-4e2b-9c41-7f6a2d8e1b35",
  });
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
    localStorage.clear();
  });

  describe("given the identity quiz", () => {
    it("offers the first three other quizzes of its category in the recommended order", () => {
      renderKnown("qt-2025");

      expect(
        screen.getByRole("heading", { level: 2, name: "Podobne quizy" }),
      ).toBeInTheDocument();
      expect(getCardTitles()).toEqual([
        "Polskie Lata 90.",
        "Orientacja seksualna",
        "Filozoficzny",
      ]);
    });
  });

  describe("given a quiz finished in this browser", () => {
    it("meets the prerendered HTML first, which knows nothing of it", async () => {
      vi.mocked(quizCatalogueStore.peek).mockReturnValue(
        getPreparedQuizEntries(),
      );
      const section = (
        <I18nProvider i18n={i18n}>
          <RouterProvider router={createSectionRouter("qt-2025")} />
        </I18nProvider>
      );
      const container = document.createElement("div");
      const onRecoverableError = vi.fn();

      finishQuiz("test-polityczny-lat-90");
      container.innerHTML = renderToString(section);
      document.body.append(container);
      expect(getCardTitles()[0]).toBe("Polskie Lata 90.");

      const root = await act(async () =>
        hydrateRoot(container, section, { onRecoverableError }),
      );

      expect(getCardTitles()[0]).toBe("Orientacja seksualna");
      expect(onRecoverableError).not.toHaveBeenCalled();

      act(() => root.unmount());
      container.remove();
    });

    it("offers another one in its place", () => {
      finishQuiz("test-polityczny-lat-90");
      renderKnown("qt-2025");

      expect(getCardTitles()).toEqual([
        "Orientacja seksualna",
        "Filozoficzny",
        "600+ pytań",
      ]);
    });
  });

  describe("given a quiz of the elections", () => {
    it("offers the others of them", () => {
      renderKnown("prezydencki2025");

      expect(getCardTitles()).toEqual([
        "Wyborczy 2023",
        "Eurowyborczy 2024",
        "Warszawski Radar Wyborczy",
      ]);
    });
  });

  describe("while the quizzes are read", () => {
    it("holds the places of three cards, then shows them", async () => {
      vi.mocked(quizCatalogueStore.read).mockResolvedValueOnce(
        getPreparedQuizEntries(),
      );
      const { container } = renderSection("qt-2025");

      expect(container.querySelector("section")).toHaveAttribute(
        "aria-busy",
        "true",
      );
      expect(screen.getAllByTestId("quiz-card-skeleton")).toHaveLength(3);
      await waitFor(() => expect(getCards()).toHaveLength(3));
      await waitFor(() =>
        expect(screen.queryByTestId("quiz-card-skeleton")).toBeNull(),
      );
    });
  });

  describe("given the quizzes could not be read", () => {
    it("is not there: the page has its own quiz to show", async () => {
      vi.mocked(quizCatalogueStore.read).mockRejectedValueOnce(
        new Error("no API"),
      );
      const { container } = renderSection("qt-2025");

      await waitFor(() =>
        expect(container.querySelector("section")).toBeNull(),
      );
    });
  });

  describe("when a card's start is pressed", () => {
    it("opens the landing page of that quiz", () => {
      const { router } = renderKnown("qt-2025");

      fireEvent.click(within(getCards()[0] as HTMLElement).getByRole("link"));

      expect(router.state.location.pathname).toBe(
        "/quizzes/test-polityczny-lat-90",
      );
    });
  });

  describe("given the band of the section", () => {
    it("draws the light band", () => {
      const { container } = renderKnown("qt-2025");

      expect(container.querySelector("section > [data-style]")).not.toBeNull();
    });
  });
});
