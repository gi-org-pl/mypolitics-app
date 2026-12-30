import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import type { QuizListingState } from "@/types/quiz-list";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizListing } from "./QuizListing";
import type { QuizListingProps } from "./QuizListing.types";

const createListing = (
  change: Partial<QuizListingState> = {},
): QuizListingState => ({
  filters: DEFAULT_QUIZ_FILTERS,
  changeFilters: vi.fn(),
  clearFilters: vi.fn(),
  panelRef: createRef<HTMLDivElement>(),
  matching: [createCatalogueQuiz(), createCatalogueQuiz({ slug: "b" })],
  counts: {
    resultKinds: { identity: 2, ideology: 0, party: 0, candidate: 0 },
    tags: { politics: 2 },
    lengths: { short: 0, medium: 2, long: 0 },
  },
  ...change,
});

const renderListing = (props: Partial<QuizListingProps> = {}) =>
  renderWithI18n(
    <QuizListing
      heading={<h1>Quizy</h1>}
      status="ready"
      listing={createListing()}
      skeleton={<p>Szkielet</p>}
      onRetry={vi.fn()}
      {...props}
    >
      <p>Karty</p>
    </QuizListing>,
  );

describe("<QuizListing />", () => {
  describe("given matching quizzes", () => {
    it("shows the heading, the search, the topics of the quizzes and the cards", () => {
      renderListing();

      expect(
        screen.getByRole("heading", { level: 1, name: "Quizy" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("search", { name: "Szukaj quizów" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Polityka" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Historia" }),
      ).not.toBeInTheDocument();
      expect(screen.getByText("Karty")).toBeInTheDocument();
    });

    it("announces how many quizzes match, for assistive technology only", () => {
      renderListing();

      expect(screen.getByRole("status")).toHaveTextContent("Pasują 2 quizy");
      expect(screen.getByRole("status")).toHaveClass("sr-only");
      expect(screen.queryByText("2 quizy")).not.toBeInTheDocument();
    });
  });

  describe("while the quizzes are read", () => {
    it("holds the place of the cards and of every topic", () => {
      renderListing({
        status: "loading",
        listing: createListing({ matching: [] }),
      });

      expect(screen.getByText("Szkielet")).toBeInTheDocument();
      expect(screen.queryByText("Karty")).not.toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Historia" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie quizów…",
      );
    });
  });

  describe("given that no quiz matches", () => {
    it("shows the empty state, which clears the filters", () => {
      const listing = createListing({
        filters: { ...DEFAULT_QUIZ_FILTERS, query: "kompas" },
        matching: [],
      });

      renderListing({ listing });
      fireEvent.click(
        screen.getByRole("button", { name: "Wyczyść wyszukiwanie i filtry" }),
      );

      expect(screen.queryByText("Karty")).not.toBeInTheDocument();
      expect(listing.clearFilters).toHaveBeenCalledTimes(1);
    });
  });

  describe("given that the quizzes could not be read", () => {
    it("says so and reads them again when asked", () => {
      const onRetry = vi.fn();

      renderListing({ status: "failed", onRetry });
      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
