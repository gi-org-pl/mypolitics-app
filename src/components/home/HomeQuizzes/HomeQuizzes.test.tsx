import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { HomeQuizzes } from "./HomeQuizzes";
import type { HomeQuizzesProps } from "./HomeQuizzes.types";

const HERO = createCatalogueQuiz({
  slug: "polskie-lata-90",
  name: "Polskie Lata 90.",
  takers: 1000,
});
const REST = [
  "Filozoficzny",
  "Kraje starożytne",
  "Test preferencji muzycznych",
  "Polityka USA",
  "Test męskości",
  "2137values",
].map((name, index) =>
  createCatalogueQuiz({
    slug: `quiz-${index}`,
    name,
    takers: 100 - index,
    category: index === 0 ? "electoral" : "social",
  }),
);

const renderSection = (
  address = "/",
  props: Partial<HomeQuizzesProps> = {},
) => {
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter initialEntries={[address]}>
        <HomeQuizzes
          quizzes={REST}
          catalogue={[HERO, ...REST]}
          status="ready"
          onRetry={vi.fn()}
          {...props}
        />
      </MemoryRouter>
    </I18nProvider>,
  );
};

// The cards of the grid: the links to a quiz's page.
const quizLinksOf = (panel: HTMLElement) =>
  within(panel)
    .getAllByRole("link")
    .filter((link) => link.getAttribute("href")?.startsWith("/quizzes/"));

const tile = () => screen.getByRole("link", { name: /^Wszystkie quizy/ });

describe("<HomeQuizzes />", () => {
  describe("given nothing narrowed", () => {
    it('is the "Quizy" section with the toolbar, five quizzes and the tile of all quizzes', () => {
      renderSection();

      const section = screen.getByRole("region", { name: "Quizy" });
      const panel = within(section).getByRole("tabpanel", {
        name: "Wszystkie",
      });

      expect(
        within(section).getByRole("search", { name: "Szukaj quizów" }),
      ).toBeInTheDocument();
      expect(quizLinksOf(panel)).toHaveLength(5);
      expect(
        within(panel).queryByRole("link", { name: "Polskie Lata 90." }),
      ).toBeNull();
      expect(tile()).toHaveAttribute("href", "/quizzes");
      expect(tile()).toHaveTextContent("7 quizów");
      expect(screen.getByRole("status")).toHaveTextContent("Pasuje 7 quizów");
    });
  });

  describe("when a search is typed", () => {
    it("lists the matching quizzes of the whole catalogue and the tile carries the search", () => {
      renderSection();

      fireEvent.change(screen.getByRole("searchbox", { name: "Szukaj" }), {
        target: { value: "lata" },
      });

      const panel = screen.getByRole("tabpanel");

      expect(
        within(panel).getByRole("link", { name: "Polskie Lata 90." }),
      ).toHaveAttribute("href", "/quizzes/polskie-lata-90");
      expect(quizLinksOf(panel)).toHaveLength(1);
      expect(tile()).toHaveAttribute("href", "/quizzes?q=lata");
      expect(screen.getByRole("status")).toHaveTextContent("Pasuje 1 quiz");
    });
  });

  describe("when a search of two words is typed key by key", () => {
    it("keeps the space between them and searches for both", async () => {
      renderSection();

      await userEvent
        .setup()
        .type(
          screen.getByRole("searchbox", { name: "Szukaj" }),
          "polskie lata",
        );

      expect(screen.getByRole("searchbox")).toHaveValue("polskie lata");
      expect(
        within(screen.getByRole("tabpanel")).getByRole("link", {
          name: "Polskie Lata 90.",
        }),
      ).toBeInTheDocument();
      expect(tile()).toHaveAttribute("href", "/quizzes?q=polskie+lata");
    });
  });

  describe("when a category tab is chosen", () => {
    it("is the panel of that tab with its quizzes", () => {
      renderSection();

      fireEvent.click(screen.getByRole("tab", { name: "Wyborcze" }));

      const panel = screen.getByRole("tabpanel", { name: "Wyborcze" });

      expect(
        within(panel).getByRole("link", { name: "Filozoficzny" }),
      ).toBeInTheDocument();
      expect(quizLinksOf(panel)).toHaveLength(1);
      expect(tile()).toHaveAttribute("href", "/quizzes?category=electoral");
    });
  });

  describe("given a search nothing matches", () => {
    it("shows the empty state, which clears the search", () => {
      renderSection("/?q=kompas");

      expect(
        screen.getByRole("heading", {
          name: "Nie znaleźliśmy quizu „kompas”",
        }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("list")).toBeNull();

      fireEvent.click(
        screen.getByRole("button", { name: "Wyczyść wyszukiwanie i filtry" }),
      );

      expect(screen.getByRole("searchbox")).toHaveValue("");
      expect(tile()).toHaveAttribute("href", "/quizzes");
      expect(screen.getByRole("tabpanel")).toHaveFocus();
    });
  });

  describe("while the quizzes are read", () => {
    it("holds their place and says so, without the empty state", () => {
      renderSection("/", { quizzes: [], catalogue: [], status: "loading" });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie quizów…",
      );
      expect(
        screen.getByRole("tabpanel").querySelector("[aria-busy='true']"),
      ).not.toBeNull();
      expect(screen.queryByText("Nie znaleźliśmy takiego quizu")).toBeNull();
      // Five places, each a row for a phone and a tile from the tablet up.
      expect(screen.getAllByTestId("quiz-card-skeleton")).toHaveLength(10);
      expect(screen.queryByRole("link")).toBeNull();
    });
  });

  describe("given no quizzes in the API", () => {
    it("shows nothing", () => {
      renderSection("/?q=kompas", { quizzes: [], catalogue: [] });

      expect(screen.queryByRole("region")).not.toBeInTheDocument();
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });
  });

  describe("given the quizzes could not be read", () => {
    it("says so and reads them again when asked", () => {
      const onRetry = vi.fn();

      renderSection("/", {
        quizzes: [],
        catalogue: [],
        status: "failed",
        onRetry,
      });
      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(screen.getByRole("alert")).toBeInTheDocument();
      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("when it is rendered", () => {
    it("has no button to create a quiz: the editor's section has it", () => {
      renderSection();

      expect(
        screen.queryByRole("button", { name: "Stwórz własny" }),
      ).not.toBeInTheDocument();
    });
  });
});
