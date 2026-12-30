import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { QuizList } from "./QuizList";
import type { QuizListProps } from "./QuizList.types";

const QUIZZES = [
  createCatalogueQuiz({
    slug: "polskie-lata-90",
    name: "Polskie Lata 90.",
    takers: 10,
    resultKinds: ["ideology"],
    tags: ["history"],
  }),
  createCatalogueQuiz({
    slug: "mypolitics",
    name: "Quiz Tożsamościowy",
    takers: 1000,
    resultKinds: ["identity"],
    tags: [],
  }),
  createCatalogueQuiz({
    slug: "prezydencki2025",
    name: "Quiz Prezydencki 2025",
    takers: 500,
    category: "electoral",
    resultKinds: ["candidate"],
    tags: ["elections"],
  }),
];

const toList = (address: string, props: Partial<QuizListProps> = {}) => (
  <I18nProvider i18n={i18n}>
    <MemoryRouter initialEntries={[address]}>
      <QuizList quizzes={QUIZZES} status="ready" onRetry={vi.fn()} {...props} />
    </MemoryRouter>
  </I18nProvider>
);

const renderList = (address = "/quizzes", props: Partial<QuizListProps> = {}) =>
  render(toList(address, props));

const quizHrefs = () =>
  screen.getAllByRole("link").map((link) => link.getAttribute("href"));

describe("<QuizList />", () => {
  describe("given nothing narrowed", () => {
    it('is headed "Quizy" and lists every quiz, the most popular first', () => {
      renderList();

      expect(
        screen.getByRole("heading", { level: 1, name: "Quizy" }),
      ).toBeInTheDocument();
      expect(quizHrefs()).toEqual([
        "/quizzes/mypolitics",
        "/quizzes/prezydencki2025",
        "/quizzes/polskie-lata-90",
      ]);
    });

    it("announces how many quizzes match and shows it nowhere", () => {
      renderList();

      expect(screen.getByRole("status")).toHaveTextContent("Pasują 3 quizy");
      expect(screen.queryByText("3 quizy")).not.toBeInTheDocument();
    });
  });

  describe("given a chosen option in the address", () => {
    it("lists the matching quizzes and shows the option on its menu", () => {
      renderList("/quizzes?result=identity");

      expect(quizHrefs()).toEqual(["/quizzes/mypolitics"]);
      expect(
        screen.getByRole("button", { name: "Wynik Tożsamość" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent("Pasuje 1 quiz");
    });
  });

  describe("when a topic is chosen and taken back", () => {
    it("lists its quizzes, then every quiz again", () => {
      renderList();

      fireEvent.click(screen.getByRole("button", { name: "Wybory" }));

      expect(quizHrefs()).toEqual(["/quizzes/prezydencki2025"]);

      fireEvent.click(screen.getByRole("button", { name: "Wszystkie" }));

      expect(quizHrefs()).toHaveLength(3);
    });
  });

  describe("while the quizzes are read", () => {
    it("holds their place and counts nothing yet", () => {
      const { container } = renderList("/quizzes", {
        quizzes: [],
        status: "loading",
      });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie quizów…",
      );
      // Six places, each a row for a phone and a tile from the tablet up.
      expect(screen.getAllByTestId("quiz-card-skeleton")).toHaveLength(12);
      expect(container.querySelector("[aria-busy='true']")).not.toBeNull();
    });
  });

  describe("given the quizzes could not be read", () => {
    it("says so and reads them again when asked", () => {
      const onRetry = vi.fn();

      renderList("/quizzes", { quizzes: [], status: "failed", onRetry });
      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(screen.getByRole("alert")).toBeInTheDocument();
      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no quizzes in the API", () => {
    it("says that there is none yet under the heading, and leads to making one", () => {
      renderList("/quizzes?q=kompas", { quizzes: [] });

      expect(
        screen.getByRole("heading", { level: 1, name: "Quizy" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "Nie ma tu jeszcze żadnego quizu",
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Zrób własny quiz" }),
      ).toHaveAttribute("href", PATHS.editorLanding);
    });

    it("leaves nothing of the skeletons once the answer has come", () => {
      const { rerender } = renderList("/quizzes", {
        quizzes: [],
        status: "loading",
      });

      expect(screen.getByRole("searchbox")).toBeInTheDocument();

      rerender(toList("/quizzes", { quizzes: [] }));

      expect(
        screen.getAllByRole("heading").map((heading) => heading.textContent),
      ).toEqual(["Quizy", "Nie ma tu jeszcze żadnego quizu"]);
      expect(
        screen.queryByTestId("quiz-card-skeleton"),
      ).not.toBeInTheDocument();
    });

    it("has nothing to search, filter or count", () => {
      renderList("/quizzes?result=identity", { quizzes: [] });

      for (const role of ["search", "searchbox", "group", "button", "status"]) {
        expect(screen.queryByRole(role)).not.toBeInTheDocument();
      }
      expect(screen.queryByText(/Nie znaleźliśmy/)).not.toBeInTheDocument();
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
      expect(document.activeElement).toContainElement(
        screen.getAllByRole("link")[0] ?? null,
      );
    });
  });
});
