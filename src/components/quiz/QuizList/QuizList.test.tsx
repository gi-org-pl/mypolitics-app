import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { QuizList } from "./QuizList";

const QUIZZES = [
  createCatalogueQuiz({
    slug: "polskie-lata-90",
    name: "Polskie Lata 90.",
    takers: 10,
    resultKinds: ["ideology"],
  }),
  createCatalogueQuiz({
    slug: "mypolitics",
    name: "Quiz Tożsamościowy",
    takers: 1000,
    resultKinds: ["identity"],
  }),
  createCatalogueQuiz({
    slug: "prezydencki2025",
    name: "Quiz Prezydencki 2025",
    takers: 500,
    category: "electoral",
    resultKinds: ["candidate"],
  }),
];

const renderList = (address = "/quizzes", intro?: ReactNode) =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter initialEntries={[address]}>
        <QuizList quizzes={QUIZZES} intro={intro} />
      </MemoryRouter>
    </I18nProvider>,
  );

const quizHrefs = () =>
  within(screen.getByRole("tabpanel"))
    .getAllByRole("link")
    .map((link) => link.getAttribute("href"));

describe("<QuizList />", () => {
  describe("given nothing narrowed", () => {
    it('is headed "Wszystkie quizy" with how many quizzes there are', () => {
      renderList();

      expect(
        screen.getByRole("heading", { level: 1, name: "Wszystkie quizy" }),
      ).toBeInTheDocument();
      expect(screen.getByText("3 quizy")).toBeInTheDocument();
    });

    it("has the toolbar of the quiz lists", () => {
      renderList();

      expect(
        screen.getByRole("search", { name: "Szukaj quizów" }),
      ).toBeInTheDocument();
    });

    it("lists every quiz, the most popular first, as the panel of the tab of all quizzes", () => {
      renderList();

      expect(
        screen.getByRole("tabpanel", { name: "Wszystkie" }),
      ).toBeInTheDocument();
      expect(quizHrefs()).toEqual([
        "/quizzes/mypolitics",
        "/quizzes/prezydencki2025",
        "/quizzes/polskie-lata-90",
      ]);
    });

    it("announces how many quizzes match and shows no chips", () => {
      renderList();

      expect(screen.getByRole("status")).toHaveTextContent("Pasują 3 quizy");
      expect(
        screen.queryByRole("list", { name: "Wybrane filtry" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given what the page puts before the list", () => {
    it("shows it between the heading and the toolbar", () => {
      renderList("/quizzes", <section aria-label="Intro" />);

      const intro = screen.getByRole("region", { name: "Intro" });

      expect(
        screen
          .getByRole("heading", { level: 1 })
          .compareDocumentPosition(intro) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        intro.compareDocumentPosition(
          screen.getByRole("search", { name: "Szukaj quizów" }),
        ) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("given a chosen option in the address", () => {
    it("lists the matching quizzes under a chip of the option", () => {
      renderList("/quizzes?result=identity");

      expect(quizHrefs()).toEqual(["/quizzes/mypolitics"]);
      expect(
        screen.getByRole("button", { name: "Usuń filtr Wynik: Tożsamość" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent("Pasuje 1 quiz");
    });
  });

  describe("when the chip of an option is pressed", () => {
    it("takes the option back and lists every quiz again", () => {
      renderList("/quizzes?result=identity");

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń filtr Wynik: Tożsamość" }),
      );

      expect(quizHrefs()).toHaveLength(3);
      expect(
        screen.queryByRole("list", { name: "Wybrane filtry" }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("tabpanel")).toHaveFocus();
    });
  });

  describe('when "Wyczyść filtry" is pressed', () => {
    it("takes the options back and keeps the search", () => {
      renderList("/quizzes?q=quiz&result=identity");

      fireEvent.click(screen.getByRole("button", { name: "Wyczyść filtry" }));

      expect(screen.getByRole("searchbox")).toHaveValue("quiz");
      expect(quizHrefs()).toEqual([
        "/quizzes/mypolitics",
        "/quizzes/prezydencki2025",
      ]);
      expect(screen.getByRole("tabpanel")).toHaveFocus();
    });
  });

  describe("when a category tab is chosen", () => {
    it("is the panel of that tab with its quizzes", () => {
      renderList();

      fireEvent.click(screen.getByRole("tab", { name: "Wyborcze" }));

      expect(
        screen.getByRole("tabpanel", { name: "Wyborcze" }),
      ).toBeInTheDocument();
      expect(quizHrefs()).toEqual(["/quizzes/prezydencki2025"]);
    });
  });

  describe("given a search nothing matches", () => {
    it("shows the empty state, which clears the search", () => {
      renderList("/quizzes?q=kompas");

      expect(
        screen.getByRole("heading", { name: "Nie znaleźliśmy quizu „kompas”" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent("Pasuje 0 quizów");

      fireEvent.click(
        screen.getByRole("button", { name: "Wyczyść wyszukiwanie i filtry" }),
      );

      expect(screen.getByRole("searchbox")).toHaveValue("");
      expect(quizHrefs()).toHaveLength(3);
      expect(screen.getByRole("tabpanel")).toHaveFocus();
    });
  });
});
